import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './Components/about/about.component';
import { PortfolioComponent } from './Components/portfolio/portfolio.component';
import { ContactComponent } from './Components/contact/contact.component';

const routes: Routes = [
  {path: "" , redirectTo: "portfolio" , pathMatch:"full"},
  {path: "about" , component:AboutComponent},
  {path: "portfolio" , component:PortfolioComponent},
  {path: "contact" , component:ContactComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
