import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiviteDtoRequest, ActiviteDtoResponse } from 'src/app/services/models';
import { ActiviteControllerService, DirigeantControllerService } from 'src/app/services/services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-activite-modification',
  templateUrl: './activite-modification.component.html',
  styleUrls: ['./activite-modification.component.scss']
})
export class ActiviteModificationComponent implements OnInit{
entrepriseID: number = 0;
  activiteID: number = 0;
  errorMsg: Array<string> = [];
  activite!: ActiviteDtoResponse;

  // Données de l'activite à modifier
  activiteRequest: ActiviteDtoRequest = {
    id: this.activiteID,
    designation: '',
    codeNomenclature: '',
    entrepriseId: this.entrepriseID,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private activiteService: ActiviteControllerService
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activatedRoute.snapshot.params['id'];
    this.activiteID = this.activatedRoute.snapshot.params['activiteId'];
    console.log('Entreprise ID:', this.entrepriseID);
    console.log('Activite ID:', this.activiteID);
    this.loadActivite();
  }

  loadActivite(): void {
    this.activiteService.getById4({id:this.activiteID}).subscribe(
      {
        next: (activite: ActiviteDtoResponse) => {
          this.activite = activite;
          console.log('Activite chargée:', this.activite);

          this.activiteRequest.id = this.activite.id ?? 0;
          this.activiteRequest.designation = this.activite.designation?? '';
          this.activiteRequest.codeNomenclature= this.activite.codeNomenclature?? '';
        },
        error: (e) => {
          console.error('Erreur lors du chargement de l\'activite:', e);
        }
      }
    );
  }

  // Fonction de mise à jour du dirigeant
  onUpdate(form: NgForm): void {
    if (form.valid) {
      this.activiteRequest.entrepriseId = this.entrepriseID;
      console.log('Entreprise ID pour la mise à jour:', this.entrepriseID);
      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous modifier cette activite ? ${this.activite.designation}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, modifier',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé la modification
          this.activiteService.update4({ body: this.activiteRequest }).subscribe(
            {
              next: (response: ActiviteDtoResponse) => {
                Swal.fire(`Modifié! ${this.activite.designation} a été modifiée avec succès. success`);
                console.log('Activite modifiée avec succès:', response);
                this.router.navigate(['/entreprise', this.activite.entrepriseId, 'activite']); // Redirection vers la liste des activites
              },
              
              error: (e) => {
                console.error('Erreur lors de la modification de l\'activte:', e);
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

  // Fonction pour annuler l'opération et revenir à la liste des activites
  onCancel(): void {
    this.router.navigate(['/entreprise', this.entrepriseID, 'activite']); // Retour à la liste des activites
  }
}
