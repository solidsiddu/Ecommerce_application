import { Routes } from '@angular/router';
import { LoginComponent } from './pages/admin/login/login.component';
import { LayoutComponent } from './pages/admin/layout/layout.component';
import { ProductsComponent } from './pages/admin/products/products.component';
import { LandingComponent } from './pages/website/landing/landing.component';
import { ForYouComponent } from './pages/website/for-you/for-you.component';
import { CategoryProductsComponent } from './pages/website/category-products/category-products.component';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },
  {
    path:'login',
    component:LoginComponent
  },
  {
    path:'landing',
    component:LandingComponent
  },
  {
    path:'for-you',
    component:ForYouComponent,
    data: { title: 'For You' }
  },
  {
    path:'mobile',
    component:ForYouComponent,
    data: { title: 'Mobiles' }
  },
  {
    path:'fashion',
    component:CategoryProductsComponent
  },
  {
    path:'',
    component:LayoutComponent,
    children: [
      {
        path:'products',
        component:ProductsComponent
      }
    ]
  }
];
