import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MembreService } from '../membre.service';
import Swal from 'sweetalert2';
import { MembreCaControllerService } from 'src/app/services/services';
import { MembreCaDtoResponse } from 'src/app/services/models';

@Component({
  selector: 'app-membre-ca-list',
  templateUrl: './membre-ca-list.component.html',
  styleUrls: ['./membre-ca-list.component.scss']
})
export class MembreCaListComponent {
  membres: MembreCaDtoResponse[] = [];
  filteredMembres: any[] = [];
  entrepriseID!: number;
  selectedMembres: any[] = [];
  errorMsg: Array<string> = [];
  searchText = '';
  isSidebarOpen = false;

  constructor(
    private membreService: MembreCaControllerService,
    private router: Router,
    private activetedRoute: ActivatedRoute
    
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activetedRoute.snapshot.params['id'];
    this.loadMembres();
  }

  // Charger les membres
  loadMembres(): void {
    this.membreService.findByEntrepriseId1({ entrepriseId: this.entrepriseID }).subscribe({
      next: (membres: MembreCaDtoResponse[]) => {
             this.membres = membres || [];
             this.filteredMembres = [...this.filteredMembres];
           },
           error: (e) => {
             console.error(e);
             this.errorMsg = e.error?.validationErrors || [e.error?.errorMsg || 'Erreur inconnue'];
           },
    });
  }

  // Basculer la barre latérale
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  // Méthode appelée lors de la recherche
  onSearch(searchText: string): void {
    this.filteredMembres = this.membres.filter((membre) =>
    membre.nom?.toLowerCase().includes(searchText.toLowerCase()) ||
    membre.prenom?.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  // Vérifie si l'élément est sélectionné
  isSelected(membre: any): boolean {
    return this.selectedMembres.includes(membre);
  }

  // Sélectionner/Désélectionner un membre individuel
  onItemSelect(membre: any, event: any): void {
    if (event.target.checked) {
      this.selectedMembres.push(membre);
    } else {
      this.selectedMembres = this.selectedMembres.filter((m) => m.id !== membre.id);
    }
  }

  // Sélectionner/Désélectionner tous les membres
  toggleSelectAll(event: any): void {
    if (event.target.checked) {
      this.selectedMembres = [...this.filteredMembres];
    } else {
      this.selectedMembres = [];
    }
  }
  onSelectionChange(selectedItems: any[]):void
  {
    this.selectedMembres = selectedItems;
    console.log('Dirigeants sélectionnés:', this.selectedMembres);
  }
  // Supprimer un membre
  onDelete(id: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.membreService.deleteById3({id}).subscribe({
          next: () => {
            this.loadMembres();
            Swal.fire('Supprimé !', 'Le membre a été supprimé.', 'success');
          },
          error: () => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        });
      }
    });
  }

  // Supprimer tous les membres sélectionnés
  onDeleteAll(): void {
   /*  if (this.selectedMembres.length === 0) {
      Swal.fire({
        title: 'Avertissement',
        text: 'Aucun membre sélectionné à supprimer.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Vous allez supprimer ${this.selectedMembres.length} membre(s) !`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        const ids = this.selectedMembres.map((m) => m.id);
        this.membreService.deleteById3(ids).subscribe({
          next: () => {
            this.loadMembres();
            Swal.fire('Supprimés !', 'Les membres sélectionnés ont été supprimés.', 'success');
          },
          error: () => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        });
      }
    }); */
  }

}
