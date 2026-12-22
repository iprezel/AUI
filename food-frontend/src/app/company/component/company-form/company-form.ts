import {Component, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {FoodCompanyService} from '../../service/foodcompanyservice';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {HttpErrorResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {FoodCompany} from '../../model/foodcompany';
import confetti from 'canvas-confetti';
@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  selector: 'app-company-form',
  styleUrl: './company-form.css',
  templateUrl: './company-form.html',
})
export class CompanyForm implements OnInit{
  private route = inject(ActivatedRoute);
  companyId = this.route.snapshot.paramMap.get('companyId')!;
  ngOnInit(): void {
    if (this.companyId != null){
      this.service.getCompany(this.companyId).subscribe(
        company => this.form.patchValue(company)
      );

    }

  }
  service: FoodCompanyService = inject(FoodCompanyService);
  router: Router = inject(Router);
  errorMsg = signal<string | null>(null);
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    nip:  new FormControl('', { nonNullable: true }),
    isPolish: new FormControl(false, { nonNullable: true }),
  });

  onSubmit(){
    const isNew = this.companyId == null;
    let id: string = this.companyId ?? crypto.randomUUID();
    this.service.putCompany(id, this.form.getRawValue()).subscribe({
      next: () => {confetti(), this.router.navigate(['/companies'],
      isNew ? { queryParams: { added: id } } : {})},
      error: (err: HttpErrorResponse) => {
        if (err.status === 409) {
          this.errorMsg.set('Firma o takim NIP już istnieje.');
        } else {
          this.errorMsg.set(`Błąd zapisu (${err.status}).`);
        }
      }
    });
  }
}
