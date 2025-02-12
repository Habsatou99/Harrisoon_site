import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ActiviteListComponent } from './activite-list/activite-list.component';
import { ActiviteCreationComponent } from './activite-creation/activite-creation.component';
import { ActiviteModificationComponent } from './activite-modification/activite-modification.component';

const routes: Routes = [
  { path: 'entreprise/:id/activite', component: ActiviteListComponent },
  { path: 'entreprise/:id/activite/ajout', component: ActiviteCreationComponent },
  { path: 'entreprise/:id/activite/modification/:activiteId', component: ActiviteModificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ActiviteRoutingModule { }
