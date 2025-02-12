import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ActiviteDtoResponse } from 'src/app/services/models';
import { ActiviteControllerService } from 'src/app/services/services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-activite-list',
  templateUrl: './activite-list.component.html',
  styleUrls: ['./activite-list.component.scss']
})
export class ActiviteListComponent {
 activites: ActiviteDtoResponse[] = [];
  filteredActivites: ActiviteDtoResponse[] = [];
  entrepriseID!: number;
  searchText = '';
  errorMsg: string[] = [];
  isSidebarOpen = false;
  selectedActivites: ActiviteDtoResponse[] = [];

  constructor(
    private activiteService: ActiviteControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activatedRoute.snapshot.params['id'];
    this.loadActivites();
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadActivites(): void {
    this.activiteService.findByEntrepriseId2({ entrepriseId: this.entrepriseID }).subscribe({
      next: (activites: ActiviteDtoResponse[]) => {
        this.activites = activites || [];
        this.filteredActivites = [...this.activites];
      },
      error: (e) => {
        console.error(e);
        this.errorMsg = e.error?.validationErrors || [e.error?.errorMsg || 'Erreur inconnue'];
      },
    });
  }

  onSearch(searchText: string): void {
    this.filteredActivites = this.activites.filter((activite) =>
      activite.designation?.toLowerCase().includes(searchText.toLowerCase()) ||
      activite.codeNomenclature?.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  onDelete(id: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.activiteService.deleteById4({ id }).subscribe({
          next: () => {
            this.loadActivites();
            Swal.fire('Supprimé !', 'L activite a été supprimé.', 'success');
          },
          error: (e) => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
            console.error(e);
          },
        });
      }
    });
  }

  toggleSelectAll(event: any): void {
    this.selectedActivites = event.target.checked ? [...this.filteredActivites] : [];
  }
 isSelected(item:any):boolean{
  return this.selectedActivites.includes(item);
 }
  onItemSelect(activite: ActiviteDtoResponse, event: any): void {
    if (event.target.checked) {
      this.selectedActivites.push(activite);
    } else {
      this.selectedActivites = this.selectedActivites.filter((d) => d.id !== activite.id);
    }
  }
onSelectionChange(selectedItems: any[]):void
{
  this.selectedActivites = selectedItems;
  console.log('Dirigeants sélectionnés:', this.selectedActivites);
}
  onDeleteAll(): void {
    if (this.selectedActivites.length === 0) {
      Swal.fire({
        title: 'Avertissement',
        text: 'Aucune activite sélectionnée à supprimer.',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6',
      });
      return;
    }

    const count = this.selectedActivites.length;
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Cette action supprimera ${count === this.activites.length ? 'tous' : count} activite(s) sélectionné(s) !`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
       
        const ids = this.selectedActivites.map((d) => d.id).filter((id): id is number => id !== undefined);

        this.activiteService.deleteMultipleActivites2({ body: ids }).subscribe({
          next: () => {
            this.loadActivites();
            Swal.fire('Supprimés !', 'Les activites sélectionnées ont été supprimés.', 'success');
          },
          error: (e) => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
            console.error(e);
          },
        });
      }
    });
  }
}
