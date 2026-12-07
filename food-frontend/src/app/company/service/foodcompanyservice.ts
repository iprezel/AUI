import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {FoodCompanies} from '../model/foodcompanies';
import {FoodCompany} from '../model/foodcompany';

@Service()
export class FoodCompanyService {
  private http: HttpClient = inject(HttpClient);
  getCompanies(): Observable<FoodCompanies> {
    return this.http.get<FoodCompanies>("/api/companies");
  }

  deleteCompany(company: FoodCompany): Observable<any> {
    return this.http.delete(`/api/companies/${company.id}`);
  }
}
