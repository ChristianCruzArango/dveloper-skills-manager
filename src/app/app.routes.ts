import { Routes } from '@angular/router';
import { SkillListComponent } from './presentation/skill/components/skill-list/skill-list.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'skills',
    pathMatch: 'full',
  },
  {
    path: 'skills',
    component: SkillListComponent,
  },
];
