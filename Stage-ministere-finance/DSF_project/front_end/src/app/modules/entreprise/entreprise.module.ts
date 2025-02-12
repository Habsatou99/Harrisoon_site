import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EntrepriseRoutingModule } from './entreprise-routing.module';
import { EntrepriseListComponent } from './entreprise-list/entreprise-list.component';
import { EntrepriseCreationComponent } from './entreprise-creation/entreprise-creation.component';
import { EntrepriseModificationComponent } from './entreprise-modification/entreprise-modification.component';
import { EntrepriseDetailComponent } from './entreprise-detail/entreprise-detail.component';
import { share } from 'rxjs';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActionnaireModule } from '../actionnaire/actionnaire.module';
import { ActionnaireCreationComponent } from '../actionnaire/actionnaire-creation/actionnaire-creation.component';

@NgModule({
  declarations: [
    EntrepriseListComponent,
    EntrepriseCreationComponent,
    EntrepriseModificationComponent,
    EntrepriseDetailComponent,
  ],
  imports: [
    CommonModule,
    EntrepriseRoutingModule,
    SharedModule,
    FormsModule, 
    ReactiveFormsModule,
    ActionnaireModule,
  ]
})
export class EntrepriseModule { }
