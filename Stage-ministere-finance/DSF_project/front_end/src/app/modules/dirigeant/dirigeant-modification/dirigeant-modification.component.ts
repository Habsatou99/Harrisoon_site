import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { DirigeantDtoRequest, DirigeantDtoResponse } from 'src/app/services/models';
import { DirigeantControllerService } from 'src/app/services/services';

@Component({
  selector: 'app-dirigeant-modification',
  templateUrl: './dirigeant-modification.component.html',
  styleUrls: ['./dirigeant-modification.component.scss']
})
export class DirigeantModificationComponent implements OnInit {
  entrepriseID: number = 0;
  dirigeantID: number = 0;
  errorMsg: Array<string> = [];
  dirigeant!: DirigeantDtoResponse;

  // Données du dirigeant à modifier
  dirigeantRequest: DirigeantDtoRequest = {
    id: this.dirigeantID,
    nom: '',
    prenom: '',
    qualite: '',
    adresse: '',
    entrepriseId: this.entrepriseID,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private dirigeantService: DirigeantControllerService
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activatedRoute.snapshot.params['id'];
    this.dirigeantID = this.activatedRoute.snapshot.params['dirigeantId'];
    console.log('Entreprise ID:', this.entrepriseID);
    console.log('Dirigeant ID:', this.dirigeantID);
    this.loadDirigeant();
  }

  loadDirigeant(): void {
    this.dirigeantService.getById2({id:this.dirigeantID}).subscribe(
      {
        next: (dirigeant: DirigeantDtoResponse) => {
          this.dirigeant = dirigeant;
          console.log('Dirigeant chargé:', this.dirigeant);

          this.dirigeantRequest.id = this.dirigeant.id ?? 0;
          this.dirigeantRequest.nom = this.dirigeant.nom ?? '';
          this.dirigeantRequest.prenom = this.dirigeant.prenom ?? '';
          this.dirigeantRequest.qualite = this.dirigeant.qualite ?? '';
          this.dirigeantRequest.adresse = this.dirigeant.adresse ?? '';
        },
        error: (e) => {
          console.error('Erreur lors du chargement du dirigeant:', e);
        }
      }
    );
  }

  // Fonction de mise à jour du dirigeant
  onUpdate(form: NgForm): void {
    if (form.valid) {
      this.dirigeantRequest.entrepriseId = this.entrepriseID;
      console.log('Entreprise ID pour la mise à jour:', this.entrepriseID);

      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous modifier ce dirigeant ? ${this.dirigeantRequest.nom} ${this.dirigeantRequest.prenom}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, modifier',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé la modification
          this.dirigeantService.update2({ body: this.dirigeantRequest }).subscribe(
            {
              next: (response: DirigeantDtoResponse) => {
                console.log('Dirigeant modifié avec succès:', response);
                Swal.fire('Modifié!', `${this.dirigeantRequest.nom} ${this.dirigeantRequest.prenom} a été modifié avec succès.`, 'success');
                this.router.navigate(['/entreprise', this.dirigeantRequest.entrepriseId, 'dirigeant']); // Redirection vers la liste des dirigeants
              },
              error: (e) => {
                console.error('Erreur lors de la modification du dirigeant:', e);
                if (e.error.validationErrors) {
                  this.errorMsg = e.error.validationErrors;
                } else {
                  this.errorMsg.push(e.error.errorMsg);
                }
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

  // Fonction pour annuler l'opération et revenir à la liste des dirigeants
  onCancel(): void {
    this.router.navigate(['/entreprise', this.entrepriseID, 'dirigeant']); // Retour à la liste des dirigeants
  }
}
