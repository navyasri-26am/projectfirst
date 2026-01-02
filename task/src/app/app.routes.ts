import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Dashboard } from './dashboard/dashboard';
import { Task } from './task/task';
import { Profile } from './profile/profile';
import { authguardGuard } from './guard/authguard-guard';


export const routes: Routes = [
    {path:'',component:Login},
    {path:'register',component:Register},
    {path:'dashboard',component:Dashboard,canActivate:[authguardGuard],
        children:[
            {path:'task',component:Task},
            {path:'profile',component:Profile},
            { path: '', redirectTo: 'tasks', pathMatch: 'full' }
        ]
    },
];
