import { Routes } from '@angular/router';
import {CompanyList} from './company/component/company-list/company-list';
import {CompanyForm} from './company/component/company-form/company-form';

export const routes: Routes = [
  { path: '', redirectTo: 'companies', pathMatch: 'full' },
  { path: 'companies', component: CompanyList },
  { path: 'companies/new', component: CompanyForm},
  { path: 'companies/:companyId/edit', component: CompanyForm},
];
