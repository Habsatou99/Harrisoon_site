import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EntrepriseListComponent } from './entreprise-list/entreprise-list.component';
import { EntrepriseModificationComponent } from './entreprise-modification/entreprise-modification.component';
import { EntrepriseCreationComponent } from './entreprise-creation/entreprise-creation.component';
import { EntrepriseDetailComponent } from './entreprise-detail/entreprise-detail.component';

const routes: Routes = [
  { path: 'entreprise', component: EntrepriseListComponent },
  { path: 'entreprise/ajout', component: EntrepriseCreationComponent },
  { path: 'entreprise/modification/:id', component: EntrepriseModificationComponent },
  { path: 'entreprise/detail/:id', component: EntrepriseDetailComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EntrepriseRoutingModule { }
