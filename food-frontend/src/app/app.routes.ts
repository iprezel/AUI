import { Routes } from '@angular/router';
import {CompanyList} from './company/component/company-list/company-list';
import {CompanyForm} from './company/component/company-form/company-form';
import CompanyDetail from './company/component/company-detail/company-detail';
import {FoodForm} from './food/component/food-form/food-form';
import FoodDetail from './food/component/food-detail/food-detail';
import {Game} from './games/component/game/game';

export const routes: Routes = [
  { path: '', redirectTo: 'companies', pathMatch: 'full' },
  { path: 'games', component: Game },
  { path: 'companies', component: CompanyList },
  { path: 'companies/new', component: CompanyForm},
  { path: 'companies/:companyId/edit', component: CompanyForm},
  { path: 'companies/:companyId', component: CompanyDetail},
  { path: 'companies/:companyId/foods/new', component: FoodForm},
  { path: 'companies/:companyId/foods/:foodId/edit', component: FoodForm},
  { path: 'companies/:companyId/foods/:foodId', component: FoodDetail},
];
