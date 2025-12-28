import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductDetailComponent } from './components/product-detail/product-detail';
import { ContactFormComponent } from './components/contact-form/contact-form';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  
  { path: 'products', component: ProductListComponent },
  { path: 'add-product', component: ProductFormComponent },        // ← Must be BEFORE products/:id
  { path: 'edit-product/:id', component: ProductFormComponent },   // ← Must be BEFORE products/:id
  { path: 'products/:id', component: ProductDetailComponent },     // ← Dynamic route goes LAST
  { path: 'contact', component: ContactFormComponent },
  { path: '**', redirectTo: '' }
];
