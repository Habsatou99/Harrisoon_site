import { Component } from '@angular/core';
import { FilialeService } from '../filiale.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FilialeControllerService } from 'src/app/services/services';
import { FilialeDtoResponse, CalculTotalDtoFilialeDtoResponse } from 'src/app/services/models';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-filiale-list',
  templateUrl: './filiale-list.component.html',
  styleUrls: ['./filiale-list.component.scss']
})
export class FilialeListComponent {
  filiales: FilialeDtoResponse[] = [];
  totalCapitalMontant: number = 0;
  totalCapitalPourcentage: number = 0;
  entrepriseID!: number;
  searchText = '';
  errorMsg: Array<string> = [];
  isSidebarOpen = false;

  selectedFiliales: FilialeDtoResponse[] = [];

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  constructor(
    private filialeService: FilialeControllerService,
    private router: Router,
    private activetedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.entrepriseID = this.activetedRoute.snapshot.params['id'];
    console.log(this.entrepriseID);

    this.loadFiliales();
  }

  loadFiliales(): void {
    this.filialeService.getFilialesByEntrepriseId({ entrepriseId: this.entrepriseID }).subscribe({
      next: (filiales: CalculTotalDtoFilialeDtoResponse) => {
        this.filiales = filiales.content || [];
        console.log('Filiales reçues:', this.filiales);
        this.totalCapitalMontant = filiales.totalCapitalM ?? 0;
        this.totalCapitalPourcentage = filiales.totalCapitalP ?? 0;
      },
      error: (e) => {
        console.error(e);
        if (e.error.validationErrors) {
          this.errorMsg = e.error.validationErrors;
        } else {
          this.errorMsg.push(e.error.errorMsg);
        }
      }
    });
  }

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
        this.filialeService.deleteById({ id: id }).subscribe({
          next: () => {
            this.loadFiliales();
            Swal.fire('Supprimé !', 'La filiale a été supprimée.', 'success');
          },
          error: (e) => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', e);
          }
        });
      }
    });
  }

  isSelected(item: any): boolean {
    return this.selectedFiliales.includes(item);
  }

  onItemSelect(item: any, event: any): void {
    if (event.target.checked) {
      this.selectedFiliales.push(item);
    } else {
      const index = this.selectedFiliales.indexOf(item);
      if (index > -1) {
        this.selectedFiliales.splice(index, 1);
      }
    }
  }

  toggleSelectAll(event: any): void {
    if (event.target.checked) {
      this.selectedFiliales = [...this.filiales];
    } else {
      this.selectedFiliales = [];
    }
  }

  onSelectionChange(selectedItems: any[]): void {
    this.selectedFiliales = selectedItems;
    console.log('Filiales sélectionnées:', this.selectedFiliales);
  }

  onDeleteAll(): void {
    if (this.selectedFiliales.length === 0) {
      Swal.fire({
        title: 'Avertissement',
        text: 'Aucune filiale sélectionnée à supprimer.',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text:
        'Cette action est irréversible et supprimera ' +
        (this.selectedFiliales.length === this.filiales.length
          ? 'toutes'
          : this.selectedFiliales.length) +
        ' filiales sélectionnées !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        const ids = this.selectedFiliales.map((f) => f.id).filter((id): id is number => id !== undefined);
        this.filialeService.deleteMultipleActivites({ body: ids }).subscribe({
          next: () => {
            this.loadFiliales();
            Swal.fire({
              title: 'Supprimées !',
              text: 'Les filiales sélectionnées ont été supprimées avec succès.',
              icon: 'success',
              confirmButtonText: 'OK',
              confirmButtonColor: '#3085d6'
            });
          },
          error: (e) => {
            Swal.fire({
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression.',
              icon: 'error',
              confirmButtonText: 'OK',
              confirmButtonColor: '#d33'
            });
            console.error(e);
          }
        });
      }
    });
  }

  onSearch(searchText: string): void {
    this.filteredFiliales = this.filiales.filter((filiale) =>
      filiale.designation?.toLowerCase().includes(searchText.toLowerCase()) ||
      filiale.nationalite?.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  filteredFiliales: any[] = [...this.filiales];
}
