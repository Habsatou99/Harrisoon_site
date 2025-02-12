import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
// La valeur de recherche
searchText: string = '';

@Output() searchChanged = new EventEmitter<string>();

// Méthode appelée à chaque changement de texte dans le champ de recherche
onSearchChange(): void {
  this.searchChanged.emit(this.searchText);
}
}
