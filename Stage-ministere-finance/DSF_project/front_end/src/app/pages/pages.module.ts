import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NgApexchartsModule } from "ng-apexcharts";



@NgModule({
  declarations: [
    PageNotFoundComponent,
    DashboardComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],  // Ajoutez cette ligne

  imports: [
    CommonModule,
    NgApexchartsModule
  ]
})
export class PagesModule { }
