import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FilialeDtoRequest, FilialeDtoResponse } from 'src/app/services/models';
import { FilialeControllerService } from 'src/app/services/services/filiale-controller.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-filiale-modification',
  templateUrl: './filiale-modification.component.html',
  styleUrls: ['./filiale-modification.component.scss']
})
export class FilialeModificationComponent {
entrepriseID: number = 0;
  errorMsg: Array<string> = [];
  filialeId!:number;
  filiale!: FilialeDtoResponse;
  
  constructor(
    private activetedRoute: ActivatedRoute, 
    private router: Router, 
    private filialeService: FilialeControllerService // Injection du service
  ) {}
  
  ngOnInit(): void {
    this.entrepriseID = this.activetedRoute.snapshot.params['id'];
    console.log(this.entrepriseID);
    this.filialeId = this.activetedRoute.snapshot.params['filialeId'];
    this.loadFiliale();

  }
  
  filialeRequest: FilialeDtoRequest = {
    designation: '',
    nationalite: '',
    nif: '',
    capitalM: 0,
    entrepriseId: this.entrepriseID,
  };
  loadFiliale(): void {
    this.filialeService.getById({id:this.filialeId}).subscribe(
      {
        next: (filiale: FilialeDtoResponse) => {
          this.filiale = filiale;

          this.filialeRequest.id = this.filiale.id ?? 0;
          this.filialeRequest.designation = this.filiale.designation ?? '';
          this.filialeRequest.nationalite = this.filiale.nationalite ?? '';
          this.filialeRequest.nif = this.filiale.nif ?? '';
          this.filialeRequest.capitalM = this.filiale.capitalM ?? 0;
          console.log(this.filialeRequest)
          this.filialeRequest.capitalP = this.filiale.capitalP ?? 0;
        },
        error: (e) => {
          console.error('Erreur lors du chargement du dirigeant:', e);
        }
      }
    );
  }
  onUpdate(form: NgForm) {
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
          this.filialeService.update({ body: this.filialeRequest }).subscribe(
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
