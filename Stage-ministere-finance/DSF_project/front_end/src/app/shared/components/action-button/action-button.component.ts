import { Component,Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-action-button',
  templateUrl: './action-button.component.html',
  styleUrls: ['./action-button.component.scss']
})
export class ActionButtonComponent {
@Input() type:'add' | 'edit' | 'delete' | 'cancel' |'detail'='add'; //Type du bouton
@Input() label:string='';//texte du bouton
@Input() icon:string='';//icone personnalisée
@Input() color:string='primary';//couleur
@Input() disabled:boolean=false;//desactiver le bouton

@Output() action =new EventEmitter<void>();//evenement emis lors du clic

//retourne l'icone par defaut en fonction du type
getDefaultIcon():string{
  switch(this.type)
  {
    case 'add': return 'fa-plus';
    case 'edit': return 'fa-edit';
    case 'delete': return 'fa-trash';
    case 'detail': return 'fa-eye';
    case 'cancel': return 'fa-times';
    default: return 'fa-question';
  }
}
}
