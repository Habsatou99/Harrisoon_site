import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FilialeRoutingModule } from './filiale-routing.module';
import { FilialeListComponent } from './filiale-list/filiale-list.component';
import { FilialeCreationComponent } from './filiale-creation/filiale-creation.component';
import { FilialeModificationComponent } from './filiale-modification/filiale-modification.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    FilialeListComponent,
    FilialeCreationComponent,
    FilialeModificationComponent
  ],
  imports: [
    CommonModule,
    FilialeRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class FilialeModule { }
