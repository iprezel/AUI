import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {FoodCompanyService} from '../../service/foodcompanyservice';
import {Foodservice} from '../../../food/service/foodservice';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Food} from '../../../food/model/food';
import {FoodCompanyDetails} from '../../model/food-company-details';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-company-details',
  styleUrl: './company-detail.css',
  templateUrl: './company-detail.html',
})
class CompanyDetail implements OnInit {
  private companyservice: FoodCompanyService = inject(FoodCompanyService);
  private foodservice: Foodservice = inject(Foodservice);
  private route = inject(ActivatedRoute);
  companyId = this.route.snapshot.paramMap.get('companyId')!;
  company = signal<FoodCompanyDetails | undefined>(undefined);
  foods = signal<Food[] | undefined>(undefined);
  ngOnInit(): void {
    this.companyservice.getCompany(this.companyId)
      .subscribe(response => this.company.set(response));
    this.loadFoods();
  }

  loadFoods(): void {
    this.foodservice.getFoods(this.companyId)
      .subscribe(response => this.foods.set(response.foods));
  }

  onDelete(food: Food): void {
    this.foodservice.deleteFood(food)
      .subscribe(() => this.loadFoods());
  }
}

export default CompanyDetail
