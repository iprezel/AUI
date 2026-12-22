import {Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {FoodCompanyService} from '../../../company/service/foodcompanyservice';
import {HttpErrorResponse} from '@angular/common/http';
import {Foodservice} from '../../service/foodservice';
import confetti from 'canvas-confetti';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-food-form',
  styleUrl: './food-form.css',
  templateUrl: './food-form.html',
})
export class FoodForm implements OnInit{
  private route = inject(ActivatedRoute);
  companyId = this.route.snapshot.paramMap.get('companyId')!;
  foodId = this.route.snapshot.paramMap.get('foodId')!;
  ngOnInit(): void {
    if (this.foodId != null){
      this.service.getFood(this.foodId).subscribe(
        food => this.form.patchValue(food)
      );

    }

  }
  service: Foodservice = inject(Foodservice);
  router: Router = inject(Router);
  errorMsg = signal<string | null>(null);
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    price:  new FormControl<number>(0, { nonNullable: true }),
    quantity: new FormControl<number>(0, { nonNullable: true }),
  });

  onSubmit(){
    const isNew = this.foodId == null;
    let id: string = this.foodId ?? crypto.randomUUID();
    this.service.putFood(this.companyId, id, this.form.getRawValue()).subscribe({
      next: () => {confetti(), this.router.navigate([`/companies/${this.companyId}`],
        isNew ? { queryParams: { added: id } } : {})},
      error: (err: HttpErrorResponse) => {
        if (err.status === 404) {
          this.errorMsg.set('Firma o nie istnieje');
        } else {
          this.errorMsg.set(`Błąd zapisu (${err.status}).`);
        }
      }
    });
  }
}
