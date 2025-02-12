import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActionnaireService } from '../actionnaire.service';  // Import du service
import Swal from 'sweetalert2';  // Importation de SweetAlert2
import { ActionnaireDtoResponse, ActionnaireDtoResquest } from 'src/app/services/models';
import { ActionnaireControllerService } from 'src/app/services/services';

@Component({
  selector: 'app-actionnaire-creation',
  templateUrl: './actionnaire-creation.component.html',
  styleUrls: ['./actionnaire-creation.component.scss']
})
export class ActionnaireCreationComponent implements OnInit{
  entrepriseID:number=0

 
  errorMsg:Array<string>=[];
  constructor(
    private activetedRoute: ActivatedRoute, 
    private router: Router, 
    private actionnaireService: ActionnaireControllerService  // Injection du service
  ) {}
  ngOnInit(): void {
    this.entrepriseID=this.activetedRoute.snapshot.params['id'];
    console.log(this.entrepriseID)
  }
  actionnaireRequest: ActionnaireDtoResquest = {
    nom: '',
    prenom: '',
    nationalite: '',
    capitalM: 0,
    entrepriseId:this.entrepriseID,

    //capitalP: 0,
  };
 
 onSubmit(form: NgForm) {
  this.errorMsg=[];
  if (form.valid) {
    this.actionnaireRequest.entrepriseId=this.entrepriseID

    // Afficher une alerte de confirmation
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous ajouter cet actionnaire ? ${this.actionnaireRequest.nom} ${this.actionnaireRequest.prenom}`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, ajouter',
      cancelButtonText: 'Annuler',
      cancelButtonColor: '#d33',
    }).then((result) => {
      if (result.isConfirmed) {
        // L'utilisateur a confirmé l'ajout
        this.actionnaireService.save5({body:this.actionnaireRequest }).subscribe(
          {
            next: (response: ActionnaireDtoResponse) => {
              console.log('Actionnaire ajouté avec succès:', response);
              Swal.fire('Ajouté!', `${this.actionnaireRequest.nom} ${this.actionnaireRequest.prenom} a été ajouté avec succès.`, 'success');
              this.router.navigate(['/entreprise',this.actionnaireRequest.entrepriseId,'actionnaire']); // Redirection vers la liste
            },
            error: (e) => {
              console.error(e);
              if(e.error.validationErrors){
                this.errorMsg = e.error.validationErrors;
              } else{
                this.errorMsg.push(e.error.errorMsg)
              }
              Swal.fire('Erreur!', 'Il y a eu une erreur lors de l\'ajout.', 'error');
            }
          }
        );
      }
    });
  } else {
    console.log('Formulaire invalide');
    Swal.fire('Erreur', 'Veuillez remplir tous les champs requis.', 'error');
  }
}


  onCancel() {
    this.router.navigate(['/entreprise', this.entrepriseID, 'actionnaire']);  // Retour à la liste des actionnaires
  }
}
