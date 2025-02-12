import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DirigeantListComponent } from './dirigeant-list/dirigeant-list.component';
import { DirigeantCreationComponent } from './dirigeant-creation/dirigeant-creation.component';
import { DirigeantModificationComponent } from './dirigeant-modification/dirigeant-modification.component';

const routes: Routes = [
  { path: 'entreprise/:id/dirigeant', component: DirigeantListComponent },
  { path: 'entreprise/:id/dirigeant/ajout', component: DirigeantCreationComponent },
  { path: 'entreprise/:id/dirigeant/modification/:dirigeantId', component: DirigeantModificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DirigeantRoutingModule { }
