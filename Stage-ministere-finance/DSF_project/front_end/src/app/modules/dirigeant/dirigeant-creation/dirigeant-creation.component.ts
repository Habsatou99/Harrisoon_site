import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { DirigeantDtoRequest, DirigeantDtoResponse } from 'src/app/services/models';
import { DirigeantControllerService } from 'src/app/services/services';

@Component({
  selector: 'app-dirigeant-creation',
  templateUrl: './dirigeant-creation.component.html',
  styleUrls: ['./dirigeant-creation.component.scss']
})
export class DirigeantCreationComponent implements OnInit {
  entrepriseID: number = 0;
  errorMsg: Array<string> = [];

  dirigeant: DirigeantDtoRequest = {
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
    console.log('Entreprise ID:', this.entrepriseID);
    this.dirigeant.entrepriseId = this.entrepriseID;
  }

  onSubmit(form: NgForm) {
    this.errorMsg = [];
    if (form.valid) {
      this.dirigeant.entrepriseId = this.entrepriseID;

      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous ajouter ce dirigeant ? ${this.dirigeant.nom} ${this.dirigeant.prenom}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, ajouter',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé l'ajout
          this.dirigeantService.save2({ body: this.dirigeant }).subscribe({
            next: (response: DirigeantDtoResponse) => {
              console.log('Dirigeant ajouté avec succès:', response);
              Swal.fire(
                'Ajouté!',
                `${this.dirigeant.nom} ${this.dirigeant.prenom} a été ajouté avec succès.`,
                'success'
              );
              this.router.navigate(['/entreprise', this.dirigeant.entrepriseId, 'dirigeant']); // Redirection vers la liste
            },
            error: (e) => {
              console.error('Erreur lors de l\'ajout du dirigeant:', e);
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
    this.router.navigate(['/entreprise', this.entrepriseID, 'dirigeant']); // Retour à la liste des dirigeants
  }
}
