import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { ShellLayout } from './shell/shell-layout/shell-layout';
import { Bpm000 } from './modules/bpm/bpm000/bpm000';
import { Bpm001 } from './modules/bpm/bpm001/bpm001/bpm001';
import { Krnicp } from './modules/krn/krnicp/krnicp/krnicp';
import { Accounts } from './modules/krn/accounts/accounts';
import { Operations } from './modules/krn/operations/operations';
import { Pmd311 } from './modules/pmd/pmd311/pmd311';
import { CreateAccount } from './modules/krn/accounts/create-account/create-account';
export const routes: Routes = [
  {
    path: 'auth',
    children: [
      { path: 'login', component: Login },
      { path: 'register', component: Register }
    ]
  },

  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },

  {
    path: '',
    component: ShellLayout,
    children: [
      {
        path: 'bpm',
        children: [
          { path: 'bpm000', component: Bpm000 },
          { path: 'bpm001', component: Bpm001 }
        ]
      },

      {
        path: 'krn',
        children: [
          {
            path: 'krnicp',
            component: Krnicp,
            children: [
              { path: 'accounts', component: Accounts, 
                children: [
                  {path: 'create', component: CreateAccount}
                ]
               },
              { path: 'operations', component: Operations ,
                children: [
                  { path: 'pmd/pmd311', component: Pmd311 }
                ]
              },

            ]
          },


        ]
      },
    ]
  },

  {
    path: '**',
    redirectTo: 'auth/login'
  }
];