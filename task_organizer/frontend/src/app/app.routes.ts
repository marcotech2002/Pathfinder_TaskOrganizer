import { RegistrationComponent } from './components/authentication/registration/registration.component';
import { Routes } from '@angular/router';
import { CategoriesComponent } from './components/categories/categories.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { TaskFormComponent } from './components/tasks/task-form/task-form.component';
import { TaskMainComponent } from './components/tasks/task-main/task-main.component';
import { AuthenticationComponent } from './components/authentication/authentication.component';
import { LoginComponent } from './components/authentication/login/login.component';
import { MainComponent } from './components/main/main.component';
import { authGuard } from './guards/auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  {
    path: 'main',
    component: MainComponent,
    children: [
      { path: '', redirectTo: 'tasks', pathMatch: 'full' },
      {
        path: 'tasks',
        component: TasksComponent,
        children: [
          { path: '', component: TaskMainComponent },
          { path: 'form', component: TaskFormComponent },
          { path: 'form/:id', component: TaskFormComponent },
        ],
      },
      {
        path: 'categories',
        component: CategoriesComponent,
      }
    ],
    canActivateChild: [authGuard]
  },
  {
    path: 'authentication',
    component: AuthenticationComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'registration', component: RegistrationComponent },
    ],
  },
];
