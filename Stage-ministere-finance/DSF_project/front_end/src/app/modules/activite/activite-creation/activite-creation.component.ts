import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiviteDtoRequest, ActiviteDtoResponse } from 'src/app/services/models';
import { ActiviteControllerService } from 'src/app/services/services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-activite-creation',
  templateUrl: './activite-creation.component.html',
  styleUrls: ['./activite-creation.component.scss']
})
export class ActiviteCreationComponent {
entrepriseID: number = 0;
  errorMsg: Array<string> = [];

  activite: ActiviteDtoRequest = {
    codeNomenclature:'',
    designation:'',
    entrepriseId: this.entrepriseID,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private activiteService: ActiviteControllerService
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activatedRoute.snapshot.params['id'];
    console.log('Entreprise ID:', this.entrepriseID);
    this.activite.entrepriseId = this.entrepriseID;
  }

  onSubmit(form: NgForm) {
    this.errorMsg = [];
    if (form.valid) {
      this.activite.entrepriseId = this.entrepriseID;

      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous ajouter cette activite ? ${this.activite.designation}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, ajouter',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé l'ajout
          this.activiteService.save4({ body: this.activite }).subscribe({
            next: (response: ActiviteDtoResponse) => {
              console.log('Activite ajouté avec succès:', response);
              Swal.fire(
                'Ajouté!',
                `${this.activite.designation}  a été ajouté avec succès.`,
                'success'
              );
              this.router.navigate(['/entreprise', this.activite.entrepriseId, 'activite']); // Redirection vers la liste
            },
            error: (e) => {
              console.error('Erreur lors de l\'ajout du activite:', e);
              if (e.error.validationErrors) {
                this.errorMsg = e.error.validationErrors;
              } else {
                this.errorMsg.push(e.error.errorMsg);
              }
              Swal.fire('Erreur!', 'Il y a eu une erreur lors de l\'ajout.', 'error');
            }
          });
        }
      });
    } else {
      console.log('Formulaire invalide');
      Swal.fire('Erreur', 'Veuillez remplir tous les champs requis.', 'error');
    }
  }

  onCancel() {
    this.router.navigate(['/entreprise', this.entrepriseID, 'activite']); // Retour à la liste des dirigeants
  }
}
