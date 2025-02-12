import { Component } from '@angular/core';
import { ActionnaireService } from '../actionnaire.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ActionnaireControllerService } from 'src/app/services/services';
import { ActionnaireDtoResponse, CalculTotalDtoActionnaireDtoResponse } from 'src/app/services/models';


@Component({
  selector: 'app-actionnaire-list',
  templateUrl: './actionnaire-list.component.html',
  styleUrls: ['./actionnaire-list.component.scss']
})
export class ActionnaireListComponent {
  actionnaires: ActionnaireDtoResponse[] = [];
  totalCapitalMontant: number = 0;
  totalCapitalPourcentage: number = 0;
  entrepriseID!:number
  searchText='';
  errorMsg:Array<string>=[];
  isSidebarOpen = false;
  
  selectedActionnaires: ActionnaireDtoResponse[] = [];
 
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  

  constructor(  private actionnaireService: ActionnaireControllerService, /*private toastr: ToastrService,*/ private router: Router,     private activetedRoute: ActivatedRoute, 
  ){}
  ngOnInit(): void {
    this.entrepriseID=this.activetedRoute.snapshot.params['id'];
    console.log(this.entrepriseID)

    this.loadActionnaire();
  }
  loadActionnaire(): void {
    this.actionnaireService.getFilialesByEntrepriseId1({ entrepriseId: this.entrepriseID }).subscribe(
      {
        next: (actionnaires: CalculTotalDtoActionnaireDtoResponse) => {
          // On assigne directement les données à la variable actionnaires
          this.actionnaires = actionnaires.content || []; // Assurer que 'content' est bien un tableau, sinon un tableau vide
          console.log('Actionnaires reçus:', this.actionnaires);
          this.totalCapitalMontant = actionnaires.totalCapitalM ?? 0;
          this.totalCapitalPourcentage =actionnaires.totalCapitalP ?? 0          
        },
        error: (e) => {
                      console.error(e);
                      if(e.error.validationErrors){
                        this.errorMsg = e.error.validationErrors;
                      } else{
                        this.errorMsg.push(e.error.errorMsg)
                      }
                    }

      }
    )
  }
  onDelete(id: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor:"#d33",
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.actionnaireService.deleteById5({id:id}).subscribe(
          {
            next: () => {
              this.loadActionnaire();
              Swal.fire('Supprimé !', 'L\'actionnaire a été supprimé.', 'success');
            },
            error: (e) => {
              Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', e);
            }
          }
        );
      }
    });
  }



  isSelected(item: any): boolean {
    return this.selectedActionnaires.includes(item);
  }

  // Méthode appelée pour sélectionner/désélectionner un élément individuel
  onItemSelect(item: any, event: any): void {
    if (event.target.checked) {
      this.selectedActionnaires.push(item);
    } else {
      const index = this.selectedActionnaires.indexOf(item);
      if (index > -1) {
        this.selectedActionnaires.splice(index, 1);
      }
    }
  }

  // Sélectionner/désélectionner tous les éléments
  toggleSelectAll(event: any): void {
    if (event.target.checked) {
      this.selectedActionnaires = [...this.actionnaires];  // Sélectionne tous les actionnaires
    } else {
      this.selectedActionnaires = [];  // Désélectionne tous les actionnaires
    }
  }

  // Méthode appelée chaque fois que la sélection change
  onSelectionChange(selectedItems: any[]): void {
    this.selectedActionnaires = selectedItems;
    console.log('Actionnaires sélectionnés:', this.selectedActionnaires);
  }
  onDeleteAll(): void {
    if (this.selectedActionnaires.length === 0) {
      Swal.fire({
        title: 'Avertissement',
        text: 'Aucun actionnaire sélectionné à supprimer.',
        icon: 'warning',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6',
      });
      return;
    }
  
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Cette action est irréversible et supprimera '+(this.selectedActionnaires.length===this.actionnaires.length ? 'tous': this.selectedActionnaires.length)+ ' actionnaires sélectionnés !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer !',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        const ids = this.selectedActionnaires.map(a => a.id).filter((id): id is number=>id!==undefined); // Récupérer les IDs
        this.actionnaireService.deleteMultipleActionnaires({ body: ids })
          .subscribe({
            next: () => {
              this.loadActionnaire(); // Recharger les données
              Swal.fire({
                title: 'Supprimés !',
                text: 'Les actionnaires sélectionnés ont été supprimés avec succès.',
                icon: 'success',
                confirmButtonText: 'OK',
                confirmButtonColor: '#3085d6',
              });
            },
            error: (e) => {
              Swal.fire({
                title: 'Erreur',
                text: 'Une erreur est survenue lors de la suppression.',
                icon: 'error',
                confirmButtonText: 'OK',
                confirmButtonColor: '#d33',
              });
              console.error(e);
            },
          });
      }
    });
  }
  
   // Méthode appelée pour gérer la recherche
   onSearch(searchText: string): void {
    // Filtrer les actionnaires en fonction du texte de recherche
    this.filteredActionnaires = this.actionnaires.filter(actionnaire =>
      actionnaire.nom?.toLowerCase().includes(searchText.toLowerCase()) ||
      actionnaire.prenom?.toLowerCase().includes(searchText.toLowerCase()) ||
      actionnaire.nationalite?.toLowerCase().includes(searchText.toLowerCase())
    );
  }
  filteredActionnaires: any[] = [...this.actionnaires];

}

