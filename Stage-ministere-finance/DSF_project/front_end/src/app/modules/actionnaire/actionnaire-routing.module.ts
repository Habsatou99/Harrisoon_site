import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActionnaireListComponent } from './actionnaire-list/actionnaire-list.component';
import { ActionnaireCreationComponent } from './actionnaire-creation/actionnaire-creation.component';
import { ActionnaireModificationComponent } from './actionnaire-modification/actionnaire-modification.component';

const routes: Routes = [
  { path: 'entreprise/:id/actionnaire', component: ActionnaireListComponent },
  { path: 'entreprise/:id/actionnaire/ajout', component: ActionnaireCreationComponent },
  { path: 'entreprise/:id/actionnaire/modification/:actionnaireId', component: ActionnaireModificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActionnaireRoutingModule { }
