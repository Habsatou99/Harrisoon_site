import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MembreCaListComponent } from './membre-ca-list/membre-ca-list.component';
import { MembreCaCreationComponent } from './membre-ca-creation/membre-ca-creation.component';
import { MembreCaModificationComponent } from './membre-ca-modification/membre-ca-modification.component';

const routes: Routes = [
  { path: 'entreprise/:id/membre_conseil', component: MembreCaListComponent},
  { path: 'entreprise/:id/membre_conseil/ajout', component: MembreCaCreationComponent },
  { path: 'entreprise/:id/membre_conseil/modification/:membreId', component: MembreCaModificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MembreCARoutingModule { }
