import {inject, Service} from '@angular/core';
import {HttpClient, HttpRequest, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Foods} from '../model/foods';
import {Food} from '../model/food';
import {FoodCompanyDetails} from '../../company/model/food-company-details';
import {FoodDetails} from '../model/food-details';

@Service()
export class Foodservice {
  private http: HttpClient = inject(HttpClient);

  getFoods(id: string): Observable<HttpResponse<Foods>> {
    return this.http.get<Foods>(`/api/companies/${id}/foods`, { observe: 'response' });
  }

  deleteFood(food: Food): Observable<any> {
    return this.http.delete(`/api/foods/${food.id}`);
  }

  putFood(companyid: string, foodid: string, body:any): Observable<any> {
    return this.http.put(`/api/companies/${companyid}/foods/${foodid}`, body);
  }

  getFood(foodid: string): Observable<FoodDetails> {
    return this.http.get<FoodDetails>(`/api/foods/${foodid}`);
  }
}
