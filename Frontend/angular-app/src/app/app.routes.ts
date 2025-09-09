import { Routes } from '@angular/router';
import { MenuPlanComponent } from './menu-plan-component/menu-plan-component';
import { MenuManager } from './menu-manager/menu-manager';
import {MenuPlanner} from './menu-planner/menu-planner';

export const routes: Routes = [
  {path: '', component: MenuPlanComponent},
  {path: 'menu-manager', component: MenuManager},
  {path: 'menu-planner', component: MenuPlanner}
];
