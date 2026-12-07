import { Routes } from '@angular/router';
import {CompanyList} from './company/component/company-list/company-list';

export const routes: Routes = [
  { path: '', redirectTo: 'companies', pathMatch: 'full' },
  { path: 'companies', component: CompanyList },
];
