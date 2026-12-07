import {Component, inject, OnInit, signal} from '@angular/core';
import {FoodCompanyService} from '../../service/foodcompanyservice';
import {FoodCompanies} from '../../model/foodcompanies';
import {FoodCompany} from '../../model/foodcompany';

@Component({
  imports: [],
  selector: 'app-company-list',
  styleUrl: './company-list.css',
  templateUrl: './company-list.html',
})
export class CompanyList implements OnInit {
  private service: FoodCompanyService = inject(FoodCompanyService);
  companies = signal<FoodCompany[]>([]);

  ngOnInit(): void {
    this.service.getCompanies()
      .subscribe(response => this.companies.set(response.foodCompanies));
  }

  onDelete(company: FoodCompany): void {
    this.service.deleteCompany(company)
      .subscribe(() => this.ngOnInit());
  }

}
