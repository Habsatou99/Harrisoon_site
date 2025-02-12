import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ActionnaireControllerService } from 'src/app/services/services';
import { ActionnaireDtoResponse, ActionnaireDtoResquest } from 'src/app/services/models';
import { NgForm } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-actionnaire-modification',
  templateUrl: './actionnaire-modification.component.html',
  styleUrls: ['./actionnaire-modification.component.scss']
})
export class ActionnaireModificationComponent implements OnInit {
  entrepriseID: number = 0;
  actionnaireID:number=0;
  errorMsg: Array<string> = [];
  actionnaire!: ActionnaireDtoResponse;

  // Données de l'actionnaire à modifier
  actionnaireRequest: ActionnaireDtoResquest = {
    id:this.actionnaireID,
    nom: '',
    prenom: '',
    nationalite: '',
    capitalM: 0,
    entrepriseId: this.entrepriseID
  };

  constructor(
    private activetedRoute: ActivatedRoute, 
    private router: Router, 
    private actionnaireService: ActionnaireControllerService
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activetedRoute.snapshot.params['id'];
    this.actionnaireID = this.activetedRoute.snapshot.params['actionnaireId'];
    console.log(this.entrepriseID);
    this.loadActionnaire()
  }
   loadActionnaire(): void {
      this.actionnaireService.getById5({ id: this.actionnaireID }).subscribe(
        {
          next: (actionnaires: ActionnaireDtoResponse) => {
            this.actionnaire = actionnaires
            console.log(this.actionnaire)

            this.actionnaireRequest.id=this.actionnaire.id ?? 0
            this.actionnaireRequest.nom=this.actionnaire.nom ?? ''
            this.actionnaireRequest.prenom=this.actionnaire.prenom ?? ''
            this.actionnaireRequest.nationalite=this.actionnaire.nationalite ?? ''
            this.actionnaireRequest.capitalM=this.actionnaire.capitalM ?? 0
          },
          error: (e) => {
                        console.log('Erreur de recherche'+e)
                      }
  
        }
      )
     
    }
  

  // Fonction de mise à jour de l'actionnaire
  onUpdate(form: NgForm): void {
    if (form.valid) {
      this.actionnaireRequest.entrepriseId = this.entrepriseID;
      console.log(this.entrepriseID)
      // Afficher une alerte de confirmation
          // L'utilisateur a confirmé la modification
          this.actionnaireService.update5({ body: this.actionnaireRequest }).subscribe(
            {
              next: (response: ActionnaireDtoResponse) => {
                console.log('Actionnaire modifié avec succès:', response);
                //this.actionnaire = response;
                console.log(response);
                Swal.fire('Modifié!', `${this.actionnaire.nom} ${this.actionnaire.prenom} a été modifié avec succès.`, 'success');
                this.router.navigate(['/entreprise', this.actionnaireRequest.entrepriseId, 'actionnaire']); // Redirection vers la liste des actionnaires
              },
              error: (e) => {
                console.error(e);
                if (e.error.validationErrors) {
                  this.errorMsg = e.error.validationErrors;
                } else {
                  this.errorMsg.push(e.error.errorMsg);
                }
              }
            }
          );
        }   
  }

  // Fonction pour annuler l'opération et revenir à la liste des actionnaires
  onCancel(): void {
    this.router.navigate(['/entreprise', this.entrepriseID, 'actionnaire']);  // Retour à la liste des actionnaires
  }
}
