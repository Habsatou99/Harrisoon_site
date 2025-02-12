import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { MembreCaControllerService } from 'src/app/services/services';
import { MembreCaDtoRequest, MembreCaDtoResponse } from 'src/app/services/models';

@Component({
  selector: 'app-membre-ca-creation',
  templateUrl: './membre-ca-creation.component.html',
  styleUrls: ['./membre-ca-creation.component.scss']
})
export class MembreCaCreationComponent implements OnInit {
  entrepriseID: number = 0;
  errorMsg: Array<string> = [];

  membre: MembreCaDtoRequest = {
    nom: '',
    prenom: '',
    qualite: '',
    adresse: '',
    entrepriseId: this.entrepriseID,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private membreService: MembreCaControllerService
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.route.snapshot.params['id'];
    console.log('Entreprise ID:', this.entrepriseID);
    this.membre.entrepriseId = this.entrepriseID;
  }

  onSubmit(form: NgForm) {
    this.errorMsg = [];
    if (form.valid) {
      this.membre.entrepriseId = this.entrepriseID;

      // Afficher une alerte de confirmation
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous ajouter ce membre ? ${this.membre.nom} ${this.membre.prenom}`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, ajouter',
        cancelButtonText: 'Annuler',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          // L'utilisateur a confirmé l'ajout
          this.membreService.save3({ body: this.membre }).subscribe({
            next: (response: MembreCaDtoResponse) => {
              console.log('Membre ajouté avec succès:', response);
              Swal.fire(
                'Ajouté!',
                `${this.membre.nom} ${this.membre.prenom} a été ajouté avec succès.`,
                'success'
              );
              this.router.navigate(['/entreprise', this.membre.entrepriseId, 'membre_conseil']); // Redirection vers la liste
            },
            error: (e) => {
              console.error('Erreur lors de l\'ajout du membre:', e);
              if (e.error.validationErrors) {
                this.errorMsg = e.error.validationErrors;
              } else {
                this.errorMsg.push(e.error.errorMsg);
              }
              Swal.fire('Erreur!', 'Il y a eu une erreur lors de l\'ajout.', 'error');
            },
          });
        }
      });
    } else {
      console.log('Formulaire invalide');
      Swal.fire('Erreur', 'Veuillez remplir tous les champs requis.', 'error');
    }
  }

  onCancel() {
    this.router.navigate(['/entreprise', this.entrepriseID, 'membre_conseil']); // Retour à la liste des membres du CA
  }
}
