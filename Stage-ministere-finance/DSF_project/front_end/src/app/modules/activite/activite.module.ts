import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiviteCreationComponent } from './activite-creation/activite-creation.component';
import { ActiviteListComponent } from './activite-list/activite-list.component';
import { ActiviteModificationComponent } from './activite-modification/activite-modification.component';
import { ActionnaireRoutingModule } from '../actionnaire/actionnaire-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActiviteRoutingModule } from './activite-routing.module';
import { HighlightSearchDirective } from './highlight-search.directive';



@NgModule({
  declarations: [
    ActiviteCreationComponent,
    ActiviteListComponent,
    ActiviteModificationComponent,
    HighlightSearchDirective
  ],
  imports: [
        CommonModule,
        ActiviteRoutingModule,
        SharedModule,
        FormsModule,
        ReactiveFormsModule, 
  ],
  exports:[
     ActiviteCreationComponent,
  ]
})
export class ActiviteModule { }
