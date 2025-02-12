import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActionnaireRoutingModule } from './actionnaire-routing.module';
import { ActionnaireListComponent } from './actionnaire-list/actionnaire-list.component';
import { ActionnaireCreationComponent } from './actionnaire-creation/actionnaire-creation.component';
import { ActionnaireModificationComponent } from './actionnaire-modification/actionnaire-modification.component';

import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchPipe } from 'src/app/shared/pipes/search.pipe';

@NgModule({
  declarations: [
    ActionnaireListComponent,
    ActionnaireCreationComponent,
    ActionnaireModificationComponent,
   
  ],
  imports: [
    CommonModule,
    ActionnaireRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule, 
    
  ],
  exports: [ // Ajoutez ceci
    ActionnaireCreationComponent,
  ]
})
export class ActionnaireModule { }
