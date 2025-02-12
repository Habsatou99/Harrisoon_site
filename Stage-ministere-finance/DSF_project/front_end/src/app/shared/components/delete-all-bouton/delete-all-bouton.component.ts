import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-delete-all-bouton',
  templateUrl: './delete-all-bouton.component.html',
  styleUrls: ['./delete-all-bouton.component.scss']
})
export class DeleteAllBoutonComponent {
 // Entrée pour le texte du bouton (personnalisable)
 @Input() buttonText: string = 'Delete All';
  
 // Entrée pour afficher une icône différente si besoin
 @Input() iconClass: string = 'fas fa-trash';
 
 // Entrée pour le message de confirmation
 //@Input() confirmationMessage: string = 'Êtes-vous sûr de vouloir supprimer tous les éléments ?';

 // Sortie pour notifier le parent que l'action a été déclenchée
 @Output() deleteAllClicked = new EventEmitter<void>();

 onDeleteAll() {
     this.deleteAllClicked.emit(); // Émet l'événement
 }
}
