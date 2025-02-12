import { Component } from '@angular/core';
import { DirigeantService } from '../dirigeant.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DirigeantDtoResponse } from 'src/app/services/models';
import { DirigeantControllerService } from 'src/app/services/services';

@Component({
  selector: 'app-dirigeant-list',
  templateUrl: './dirigeant-list.component.html',
  styleUrls: ['./dirigeant-list.component.scss']
})
export class DirigeantListComponent {
  dirigeants: DirigeantDtoResponse[] = [];
  filteredDirigeants: DirigeantDtoResponse[] = [];
  entrepriseID!: number;
  searchText = '';
  errorMsg: string[] = [];
  isSidebarOpen = false;
  selectedDirigeants: DirigeantDtoResponse[] = [];

  constructor(
    private dirigeantService: DirigeantControllerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activatedRoute.snapshot.params['id'];
    this.loadDirigeants();
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  loadDirigeants(): void {
    this.dirigeantService.findByEntrepriseId({ entrepriseId: this.entrepriseID }).subscribe({
      next: (dirigeants: DirigeantDtoResponse[]) => {
        this.dirigeants = dirigeants || [];
        this.filteredDirigeants = [...this.dirigeants];
      },
      error: (e) => {
        console.error(e);
        this.errorMsg = e.error?.validationErrors || [e.error?.errorMsg || 'Erreur inconnue'];
      },
    });
  }

  onSearch(searchText: string): void {
    this.filteredDirigeants = this.dirigeants.filter((dirigeant) =>
      dirigeant.nom?.toLowerCase().includes(searchText.toLowerCase()) ||
      dirigeant.prenom?.toLowerCase().includes(searchText.toLowerCase())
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
        this.dirigeantService.deleteById2({ id }).subscribe({
          next: () => {
            this.loadDirigeants();
            Swal.fire('Supprimé !', 'Le dirigeant a été supprimé.', 'success');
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
    this.selectedDirigeants = event.target.checked ? [...this.filteredDirigeants] : [];
  }
 isSelected(item:any):boolean{
  return this.selectedDirigeants.includes(item);
 }
  onItemSelect(dirigeant: DirigeantDtoResponse, event: any): void {
    if (event.target.checked) {
      this.selectedDirigeants.push(dirigeant);
    } else {
      this.selectedDirigeants = this.selectedDirigeants.filter((d) => d.id !== dirigeant.id);
    }
  }
onSelectionChange(selectedItems: any[]):void
{
  this.selectedDirigeants = selectedItems;
  console.log('Dirigeants sélectionnés:', this.selectedDirigeants);
}
  onDeleteAll(): void {
    if (this.selectedDirigeants.length === 0) {
      Swal.fire({
        title: 'Avertissement',
        text: 'Aucun dirigeant sélectionné à supprimer.',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6',
      });
      return;
    }

    const count = this.selectedDirigeants.length;
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Cette action supprimera ${count === this.dirigeants.length ? 'tous' : count} dirigeant(s) sélectionné(s) !`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
       
        const ids = this.selectedDirigeants.map((d) => d.id).filter((id): id is number => id !== undefined);

        this.dirigeantService.deleteMultipleActivites1({ body: ids }).subscribe({
          next: () => {
            this.loadDirigeants();
            Swal.fire('Supprimés !', 'Les dirigeants sélectionnés ont été supprimés.', 'success');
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
