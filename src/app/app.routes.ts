import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { AutorComponent } from './pages/autor/autor.component';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { productogGuard } from './guards/productog-guard';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'productos', component: ProductosComponent, canActivate: [productogGuard] },
    { path: "login", component: Login },
    { path: "registro", component: Registro },
    { path: 'producto/:idProducto', component: AutorComponent },

    { path: '**', redirectTo: 'home' }
];
