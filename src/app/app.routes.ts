import { Routes } from '@angular/router';
import { ComidasList } from './pages/comidas-list/comidas-list';
import { ComidaForm } from './pages/comida-form/comida-form';
import { Cart } from './pages/cart/cart';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    {path: '', redirectTo: 'comidas', pathMatch: 'full'},
    {path: 'comidas', component: ComidasList},
    {path: 'comidas/new', component: ComidaForm},
    {path: 'comidas/:id', component: ComidaForm},
    {path: 'cart', component: Cart},
    {path: '**', component: NotFound}
];
