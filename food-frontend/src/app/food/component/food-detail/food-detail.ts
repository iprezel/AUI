import {Component, inject, OnInit, signal} from '@angular/core';
import {FoodCompanyService} from '../../../company/service/foodcompanyservice';
import {Foodservice} from '../../service/foodservice';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {FoodDetails} from '../../model/food-details';
import CompanyDetail from '../../../company/component/company-detail/company-detail';
import {FoodCompanyDetails} from '../../../company/model/food-company-details';

@Component({
  imports: [RouterLink],
  selector: 'app-food-details',
  styleUrl: './food-detail.css',
  templateUrl: './food-detail.html',
})
class FoodDetail implements OnInit {
  private companyservice: FoodCompanyService = inject(FoodCompanyService);
  private foodservice: Foodservice = inject(Foodservice);
  private route = inject(ActivatedRoute);
  companyId = this.route.snapshot.paramMap.get('companyId')!;
  foodId = this.route.snapshot.paramMap.get('foodId')!;
  food = signal<FoodDetails | undefined>(undefined);
  company = signal<FoodCompanyDetails| undefined>(undefined);
  ngOnInit(): void {
    this.foodservice.getFood(this.foodId)
      .subscribe(response => this.food.set(response));
    this.companyservice.getCompany(this.companyId)
      .subscribe(response => this.company.set(response))
  }
}
export default FoodDetail;
