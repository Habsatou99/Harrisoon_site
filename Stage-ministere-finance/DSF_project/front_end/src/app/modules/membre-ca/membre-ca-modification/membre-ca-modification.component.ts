import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MembreCaDtoRequest, MembreCaDtoResponse } from 'src/app/services/models';
import { MembreCaControllerService } from 'src/app/services/services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-membre-ca-modification',
  templateUrl: './membre-ca-modification.component.html',
  styleUrls: ['./membre-ca-modification.component.scss']
})
export class MembreCaModificationComponent {
  entrepriseID: number = 0;
    membreID:number=0;
    errorMsg: Array<string> = [];
    membre!: MembreCaDtoResponse;
  
    // Données de l'actionnaire à modifier
    membreRequest: MembreCaDtoRequest = {
      id:this.membreID,
      nom: '',
      prenom: '',
      adresse: '',
      qualite:'',
      entrepriseId: this.entrepriseID
    };
  
    constructor(
      private activetedRoute: ActivatedRoute, 
      private router: Router, 
      private membreService: MembreCaControllerService
    ) {}
  
    ngOnInit(): void {
      this.entrepriseID = this.activetedRoute.snapshot.params['id'];
      this.membreID = this.activetedRoute.snapshot.params['membreId'];
      console.log(this.entrepriseID);
      this.loadActionnaire()
    }
     loadActionnaire(): void {
        this.membreService.getById3({ id: this.membreID }).subscribe(
          {
            next: (membre: MembreCaDtoResponse) => {
              this.membre = membre
              console.log(this.membre)
  
              this.membreRequest.id=this.membre.id ?? 0
              this.membreRequest.nom=this.membre.nom ?? ''
              this.membreRequest.prenom=this.membre.prenom ?? ''
              this.membreRequest.adresse=this.membre.adresse ?? ''
              this.membreRequest.qualite=this.membre.qualite ?? ''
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
        this.membreRequest.entrepriseId = this.entrepriseID;
        console.log(this.entrepriseID)
        // Afficher une alerte de confirmation
            // L'utilisateur a confirmé la modification
            this.membreService.update3({ body: this.membreRequest }).subscribe(
              {
                next: (response: MembreCaDtoResponse) => {
                  console.log('membre CA modifié avec succès:', response);
                  //this.actionnaire = response;
                  console.log(response);
                  Swal.fire('Modifié!', `${this.membre.nom} ${this.membre.prenom} a été modifié avec succès.`, 'success');
                  this.router.navigate(['/entreprise', this.membreRequest.entrepriseId, 'membre_conseil']); // Redirection vers la liste des actionnaires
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
      this.router.navigate(['/entreprise', this.entrepriseID, 'membre_conseil']);  // Retour à la liste des actionnaires
    }

}
