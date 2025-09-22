import { Routes } from '@angular/router';
import { MasterPage } from './shared/components/master-page/master-page';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    { 
        path: '', 
        component: MasterPage, 
        children: [
            { path: 'home', pathMatch: 'prefix', component: Home },
            { path: '', pathMatch: 'prefix', redirectTo: 'home' },
            { path: '**', pathMatch: 'prefix', component: NotFound },
        ]
    }
];
