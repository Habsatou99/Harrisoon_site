import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FilialeService } from '../filiale.service';
import { FilialeControllerService } from 'src/app/services/services';
import { FilialeDtoRequest, FilialeDtoResponse } from 'src/app/services/models';

@Component({
  selector: 'app-filiale-creation',
  templateUrl: './filiale-creation.component.html',
  styleUrls: ['./filiale-creation.component.scss']
})
export class FilialeCreationComponent implements OnInit {
  entrepriseID: number = 0;
  errorMsg: Array<string> = [];
  
  constructor(
    private activetedRoute: ActivatedRoute, 
    private router: Router, 
    private filialeService: FilialeControllerService // Injection du service
  ) {}
  
  ngOnInit(): void {
    this.entrepriseID = this.activetedRoute.snapshot.params['id'];
    console.log(this.entrepriseID);
  }
  
  filialeRequest: FilialeDtoRequest = {
    designation: '',
    nationalite: '',
    nif: '',
    capitalM: 0,
    entrepriseId: this.entrepriseID,
  };

  onSubmit(form: NgForm) {
    this.errorMsg = [];
    if (form.valid) {
      this.filialeRequest.entrepriseId = this.entrepriseID;

      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous ajouter cette filiale ? ${this.filialeRequest.designation}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, ajouter',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé l'ajout
          this.filialeService.save({ body: this.filialeRequest }).subscribe(
            {
              next: (response: FilialeDtoResponse) => {
                console.log('Filiale ajoutée avec succès:', response);
                Swal.fire('Ajouté!', `${this.filialeRequest.designation} a été ajoutée avec succès.`, 'success');
                this.router.navigate(['/entreprise', this.filialeRequest.entrepriseId, 'filiale']); // Redirection vers la liste
              },
              error: (e) => {
                console.error(e);
                if (e.error.validationErrors) {
                  this.errorMsg = e.error.validationErrors;
                } else {
                  this.errorMsg.push(e.error.errorMsg);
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
    this.router.navigate(['/entreprise', this.entrepriseID, 'filiale']); // Retour à la liste des filiales
  }
}
