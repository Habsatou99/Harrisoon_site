import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FilialeListComponent } from './filiale-list/filiale-list.component';
import { FilialeCreationComponent } from './filiale-creation/filiale-creation.component';
import { FilialeModificationComponent } from './filiale-modification/filiale-modification.component';

const routes: Routes = [
  { path: 'entreprise/:id/filiale', component: FilialeListComponent},
  { path: 'entreprise/:id/filiale/ajout', component: FilialeCreationComponent },
  { path: 'entreprise/:id/filiale/modification/:filialeId', component: FilialeModificationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FilialeRoutingModule { }
