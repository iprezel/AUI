import {FoodCompanyDetails} from '../../company/model/food-company-details';

export interface FoodDetails {
  id: string,
  name: string,
  price: number,
  quantity: number,
  foodCompany: string;
}
