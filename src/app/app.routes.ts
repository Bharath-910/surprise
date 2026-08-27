import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Letter } from './pages/letter/letter';
import { Love } from './pages/love/love';
import { Promises } from './pages/promises/promises';
import { Future } from './pages/future/future';
import { Heart } from './pages/heart/heart';
import { Birthday } from './pages/birthday/birthday';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'letter',
    component: Letter
  },

  {
    path: 'love',
    component: Love
  },

  {
    path: 'promises',
    component: Promises
  },

  {
    path: 'future',
    component: Future
  },

  {
    path: 'heart',
    component: Heart
  },

  {
    path: 'birthday',
    component: Birthday
  },

  {
    path: '**',
    redirectTo: ''
  }

];