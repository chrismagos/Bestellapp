import { Routes } from '@angular/router';
import { MenuPlanComponent } from './menu-plan-component/menu-plan-component';
import { MenuManager } from './menu-manager/menu-manager';

export const routes: Routes = [
  {path: '', component: MenuPlanComponent},
  {path: 'menu-manager', component: MenuManager}
];
