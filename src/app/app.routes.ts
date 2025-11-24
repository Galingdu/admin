import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';
// import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent:() => import('./pages/login/login').then(m=>m.Login)
    },{
        path: 'register',
        loadComponent:() => import('./pages/register/register').then(m=>m.RegisterComponent)
    },
    {
        path: 'dashboard',
        loadComponent:() => import('./pages/dashboard/dashboard').then(m=>m.Dashboard),canActivate:[authGuard]

    },{
        path:'admin',
        loadComponent:() => import('./layout/mainLayout').then(m=>m.LayoutDemoSidebarComponent),canActivate:[authGuard,roleGuard],
        children:[
            {
                path:'',
                loadComponent:()=>import('./pages/admin/admin').then(m=>m.Admin)
            }
        ]

    },
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path:'view/:id',
        loadComponent:()=> import('./pages/view-component/view-component').then(m=>m.ViewComponent),canActivate:[authGuard]

    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
