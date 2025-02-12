import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MembreCARoutingModule } from './membre-ca-routing.module';
import { MembreCaListComponent } from './membre-ca-list/membre-ca-list.component';
import { MembreCaCreationComponent } from './membre-ca-creation/membre-ca-creation.component';
import { MembreCaModificationComponent } from './membre-ca-modification/membre-ca-modification.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MembreCaListComponent,
    MembreCaCreationComponent,
    MembreCaModificationComponent
  ],
  imports: [
    CommonModule,
    MembreCARoutingModule,
    SharedModule,
    FormsModule, 
  ]
})
export class MembreCAModule { }
