import { Component } from '@angular/core';
import { EntrepriseService } from '../entreprise.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { EntrepriseDtoResponse } from 'src/app/services/models';
import { EntrepriseControllerService } from 'src/app/services/services';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-entreprise-list',
  templateUrl: './entreprise-list.component.html',
  styleUrls: ['./entreprise-list.component.scss']
})
export class EntrepriseListComponent {
  entreprises: EntrepriseDtoResponse[] = [];
    filteredEntreprises: EntrepriseDtoResponse[] = [];
    searchText = '';
    errorMsg: string[] = [];
  
    constructor(
      private entrepriseService: EntrepriseControllerService,
      private router: Router,
      private activatedRoute: ActivatedRoute
    ) {}
  
    ngOnInit(): void {
      this.loadEntreprises();
    }
  
    loadEntreprises(): void {
      this.entrepriseService.getAll().subscribe({
        next: (entreprises: EntrepriseDtoResponse[]) => {
          this.entreprises = entreprises || [];
          this.filteredEntreprises = [...this.entreprises];
        },
        error: (e) => {
          console.error(e);
          this.errorMsg = e.error?.validationErrors || [e.error?.errorMsg || 'Erreur inconnue'];
        },
      });
    }
  
    onSearch(searchText: string): void {
      this.filteredEntreprises = this.entreprises.filter((entreprise) =>
        entreprise.denominationSociale?.toLowerCase().includes(searchText.toLowerCase()) ||
        entreprise.nif?.toLowerCase().includes(searchText.toLowerCase())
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
          this.entrepriseService.deleteById1({ id }).subscribe({
            next: () => {
              this.loadEntreprises();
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

     // Générer le fichier PDF
     generatePDF(): void {
      const doc = new jsPDF();
    
      // Fonction pour ajouter un texte avec gestion du défilement des pages
      const addText = (text: string, yOffset: number, fontSize: number = 12, bold: boolean = false, color: string = '#000000') => {
          if (yOffset >= 270) {
              doc.addPage();  // Ajouter une nouvelle page si nécessaire
              yOffset = 10;   // Réinitialiser la position verticale
          }
          doc.setTextColor(color); 
          doc.setFontSize(fontSize); 
          if (bold) {
              doc.setFont('helvetica', 'bold');
          } else {
              doc.setFont('helvetica', 'normal');
          }
          doc.text(text, 10, yOffset); // Ajouter le texte à la position donnée
          return yOffset + 10;  // Retourner la nouvelle position pour l'ajout suivant
      };
  
      // Titre du PDF
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('Liste des Entreprises', 105, 20, { align: 'center' });
  
      let yOffset = 30;
  
      // En-tête du tableau avec un fond coloré et texte blanc
      doc.setFillColor(20, 20, 255); // Gris foncé
      doc.rect(10, yOffset, 190, 10, 'F'); // Dessiner un rectangle rempli pour l'en-tête
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255); // Texte blanc
      doc.text('Index', 20, yOffset + 7); // Ajout du texte pour l'index
      doc.text('Nom de l\'Entreprise', 40, yOffset + 7);
      doc.text('NIF', 100, yOffset + 7);
      doc.text('Téléphone', 160, yOffset + 7);
      yOffset += 15; // Espacement après l'en-tête
  
      // Remplir le tableau avec les données des entreprises
      this.entreprises.forEach((entreprise, index) => {
          // Ajouter une nouvelle page si nécessaire
          if (yOffset >= 250) {
              doc.addPage();
              yOffset = 10;
          }
  
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(20, 0, 0); // Texte noir
          
          // Ajouter l'index et les données de l'entreprise
          doc.text((index + 1).toString(), 20, yOffset); // Afficher l'index
          doc.text(entreprise.denominationSociale!, 40, yOffset);
          doc.text(entreprise.nif!, 100, yOffset); // Secteur
          doc.text(entreprise.telephone!, 160, yOffset); // Adresse
  
          yOffset += 10; // Espacement entre les lignes
      });
  
      // Dessiner une bordure pour le tableau
      doc.setLineWidth(0.5);
      doc.setDrawColor(0, 0, 0); // Couleur de la bordure : noire
      doc.rect(10, 30, 190, yOffset - 30); // Dessiner le rectangle du tableau
  
      // Prévisualiser le PDF dans un nouvel onglet
      const pdfOutput = doc.output('blob');
      const pdfUrl = URL.createObjectURL(pdfOutput);
      window.open(pdfUrl, '_blank');
  }
  

  // Générer le fichier Excel
  generateExcel() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.entreprises);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Entreprises');

    // Générer et télécharger le fichier Excel
    XLSX.writeFile(wb, 'entreprises.xlsx');
  }
}
