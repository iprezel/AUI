import {Component, inject, OnInit, signal} from '@angular/core';
import {FoodCompanyService} from '../../service/foodcompanyservice';
import {FoodCompanies} from '../../model/foodcompanies';
import {FoodCompany} from '../../model/foodcompany';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  imports: [
    RouterLink

  ],
  selector: 'app-company-list',
  styleUrl: './company-list.css',
  templateUrl: './company-list.html',
})
export class CompanyList implements OnInit {
  private service: FoodCompanyService = inject(FoodCompanyService);
  companies = signal<FoodCompany[] | undefined>(undefined);
  private route = inject(ActivatedRoute);
  addedId = this.route.snapshot.queryParamMap.get('added');

  ngOnInit(): void {
    this.service.getCompanies()
      .subscribe(response => this.companies.set(response.foodCompanies));
  }

  onDelete(company: FoodCompany): void {
    this.service.deleteCompany(company)
      .subscribe(() => this.ngOnInit());
  }

}
