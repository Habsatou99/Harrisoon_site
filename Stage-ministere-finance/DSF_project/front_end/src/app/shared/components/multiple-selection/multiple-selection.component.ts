import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-multiple-selection',
  templateUrl: './multiple-selection.component.html',
  styleUrls: ['./multiple-selection.component.scss']
})
export class MultipleSelectionComponent {
  @Input() items: any[] = [];  // Liste des éléments à afficher (par exemple des objets)
  @Input() selectedItems: any[] = [];  // Éléments sélectionnés
  @Output() selectionChange = new EventEmitter<any[]>();  // Événement pour notifier la sélection

  // Méthode pour sélectionner ou désélectionner un élément
  toggleSelection(item: any): void {
    const index = this.selectedItems.indexOf(item);
    if (index > -1) {
      this.selectedItems.splice(index, 1);  // Désélectionner
    } else {
      this.selectedItems.push(item);  // Sélectionner
    }
    this.selectionChange.emit(this.selectedItems);  // Émettre la nouvelle sélection
  }

  // Méthode pour sélectionner tous les éléments
  selectAll(): void {
    this.selectedItems = [...this.items];
    this.selectionChange.emit(this.selectedItems);
  }

  // Méthode pour désélectionner tous les éléments
  deselectAll(): void {
    this.selectedItems = [];
    this.selectionChange.emit(this.selectedItems);
  }

  // Méthode pour vérifier si un élément est sélectionné
  isSelected(item: any): boolean {
    return this.selectedItems.includes(item);
  }

}
