import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DirigeantRoutingModule } from './dirigeant-routing.module';
import { DirigeantListComponent } from './dirigeant-list/dirigeant-list.component';
import { DirigeantCreationComponent } from './dirigeant-creation/dirigeant-creation.component';
import { DirigeantModificationComponent } from './dirigeant-modification/dirigeant-modification.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    DirigeantListComponent,
    DirigeantCreationComponent,
    DirigeantModificationComponent
  ],
  imports: [
    CommonModule,
    DirigeantRoutingModule,
    SharedModule,
    FormsModule, 
  ]
})
export class DirigeantModule { }
