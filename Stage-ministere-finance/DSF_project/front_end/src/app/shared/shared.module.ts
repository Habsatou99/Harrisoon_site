import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActionButtonComponent } from './components/action-button/action-button.component';
import { DeleteAllBoutonComponent } from './components/delete-all-bouton/delete-all-bouton.component';
import { SearchComponent } from './components/search/search.component';
import { MultipleSelectionComponent } from './components/multiple-selection/multiple-selection.component';
import { SearchPipe } from './pipes/search.pipe';
import { HighlightSearchDirective } from './directives/highlight-search.directive';




@NgModule({
  declarations: [
    ActionButtonComponent,
    DeleteAllBoutonComponent,
    SearchComponent,
    MultipleSelectionComponent,
    SearchPipe,
    HighlightSearchDirective,

  ],
  imports: [
    CommonModule
  ],
  exports: [ // Ajoutez ceci
    ActionButtonComponent,
    DeleteAllBoutonComponent,
    SearchComponent,
    MultipleSelectionComponent,
    SearchPipe,
    HighlightSearchDirective,

  ]
})
export class SharedModule { }
