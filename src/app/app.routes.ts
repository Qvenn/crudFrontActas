import { Routes } from '@angular/router';

export const routes: Routes = [
    
    {
        path: '',
        loadComponent: () => import('./reunion/reunion.component'),
        children: [
            {
                path: 'Reunion',
                loadComponent: () => import('./reunion/reunion.component')
            },  
            {
                path: '',
                redirectTo: 'Reunion',
                pathMatch: 'full'
            } 
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];

