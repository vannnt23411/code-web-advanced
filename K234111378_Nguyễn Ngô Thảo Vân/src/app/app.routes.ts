import { Routes } from '@angular/router';
import { Drinks } from './drinks/drinks';
import { Foods } from './foods/foods';
import { PageNotFound } from './page-not-found/page-not-found';
import { DrinkDetail } from './drink-detail/drink-detail';


export const routes: Routes = [
    {path: '', redirectTo:'/drinks',pathMatch: 'full'},
    {path: 'drinks', component: Drinks},
    {path: 'foods', component: Foods},    
    {path: 'drinks/:id', component: DrinkDetail},    
    {path: '**', component: PageNotFound}
];
