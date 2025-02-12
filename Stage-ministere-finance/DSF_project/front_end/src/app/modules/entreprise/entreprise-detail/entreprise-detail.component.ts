import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { color } from 'html2canvas/dist/types/css/types/color';
import jsPDF from 'jspdf';
import { ActionnaireDtoResponse, ActiviteDtoResponse, CalculTotalDtoActionnaireDtoResponse, CalculTotalDtoFilialeDtoResponse, DirigeantDtoResponse, EntrepriseDtoResponse, FilialeDtoResponse, MembreCaDtoResponse } from 'src/app/services/models';
import { ActionnaireControllerService, ActiviteControllerService, DirigeantControllerService, EntrepriseControllerService, FilialeControllerService, MembreCaControllerService } from 'src/app/services/services';
import * as XLSX from 'xlsx';


@Component({
  selector: 'app-entreprise-detail',
  templateUrl: './entreprise-detail.component.html',
  styleUrls: ['./entreprise-detail.component.scss']
})
export class EntrepriseDetailComponent {
  dirigeants: DirigeantDtoResponse[] = [];
  actionnaires:ActionnaireDtoResponse[]=[];
  filiales:FilialeDtoResponse[]=[];
  activites:ActiviteDtoResponse[]=[];
  membres:MembreCaDtoResponse[]=[];
  entreprise!:EntrepriseDtoResponse;
  entrepriseId:number = 0;
  /*entreprises: any[] = [
    {
      id: 2,
      denominationSociale: 'Tech Innov SARL',
      adresse: '123 Rue des Startups, Niamey',
      nif: '123456789',
      codePostal: '8000',
      ville: 'Niamey',
      telephone: '+227 90 123 456',
      email: 'contact@techinnov.ne',
      exerciceClos: '2023-12-31',
      numeroTeledeclarant: 101,
      sigle: 'TIS',
      duree: 5,
      fJ: 'SARL',
      rF: 'Réel Simplifié',
      pSS: 'Niger',
      nEP: 3,
      nEHP: 1,
      pAEP: 2018,
      eSCP: false,
      eSCPN: true,
      eSCPE: false,
      activite: [
        { designation: 'Développement Web', codeNomenclature: '6201Z' },
        { designation: 'Consulting IT', codeNomenclature: '6202Z' }
      ],
      actionnaires: [
        {
          nom: "John",
          prenom: "Doe",
          nationalite: "Américaine",
          capitalM: 50.0,
          capitalP: 0.0
        },
        {
          nom: "John",
          prenom: "Doe",
          nationalite: "Américaine",
          capitalM: 50.0,
          capitalP: 0.0
        },
      ]
      ,
      dirigeant: [
        { nom: 'Alice Smith', poste: 'Directrice Générale' },
        { nom: 'Bob Johnson', poste: 'Responsable Financier' }
      ],
      membreConseilAdministration: [
        { nom: 'Evelyn Brown', poste: 'Présidente' },
        { nom: 'David Green', poste: 'Secrétaire' }
      ],
      filiale: [
        { nom: 'Tech Innov Niger', pays: 'Niger', activite: 'Formation IT' },
        { nom: 'Tech Innov Afrique', pays: 'Bénin', activite: 'Consulting' }
      ]
    },
    // Ajoutez d'autres entreprises ici si nécessaire
  ];*/

  constructor(
        private entrepriseService:EntrepriseControllerService,
        private filialeService:FilialeControllerService,
        private membreService:MembreCaControllerService,
        private activiteService:ActiviteControllerService,
        private actionnaireService:ActionnaireControllerService,
        private dirigeantService: DirigeantControllerService,
        private router: Router,
        private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.entrepriseId  = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.loadEntreprise();
    this.loadActionnaire();
    this.loadDirigeants();
    this.loadActivites();
    this.loadFiliales();
    this.loadMembres()
  }


  loadEntreprise(): void {
    this.entrepriseService.getById1({ id: this.entrepriseId }).subscribe({
      next: (entreprise: EntrepriseDtoResponse) => {
        this.entreprise = entreprise || [];
        console.log('ENTREPRISE : ' + this.entreprise)
      },
      error: (e) => {
        console.log('ENTREPRISE ERROR: ' + e)

        // TODO
      },
    });
  }

  loadDirigeants(): void {
    this.dirigeantService.findByEntrepriseId({ entrepriseId: this.entrepriseId }).subscribe({
      next: (dirigeants: DirigeantDtoResponse[]) => {
        this.dirigeants = dirigeants || [];
      },
      error: (e) => {
        // TODO
      },
    });
  }
   loadActionnaire(): void {
      this.actionnaireService.getFilialesByEntrepriseId1({ entrepriseId: this.entrepriseId }).subscribe(
        {
          next: (actionnaires: CalculTotalDtoActionnaireDtoResponse) => {
            // On assigne directement les données à la variable actionnaires
            this.actionnaires = actionnaires.content || []; // Assurer que 'content' est bien un tableau, sinon un tableau vide
            console.log('Actionnaires reçus:', this.actionnaires);
                  },
          error: (e) => {
            console.error(e);
             //TODO
          }
  
        }
      )
    }

    loadActivites(): void {
      this.activiteService.findByEntrepriseId2({ entrepriseId: this.entrepriseId }).subscribe({
        next: (activites: ActiviteDtoResponse[]) => {
          this.activites = activites || [];
        },
        error: (e) => {
          console.error(e);
          //TODO
        },
      });
    }

    loadFiliales(): void {
        this.filialeService.getFilialesByEntrepriseId({ entrepriseId: this.entrepriseId }).subscribe({
          next: (filiales: CalculTotalDtoFilialeDtoResponse) => {
            this.filiales = filiales.content || [];
          },
          error: (e) => {
            console.error(e);
            //TODO
          }
        });
      }

      loadMembres(): void {
        this.membreService.findByEntrepriseId1({ entrepriseId: this.entrepriseId }).subscribe({
          next: (membres: MembreCaDtoResponse[]) => {
                 this.membres = membres || [];
               },
               error: (e) => {
                 console.error(e);
                 //TODO
               },
        });
      }
      onCancel() {
        this.router.navigate(['/entreprise']);  // Retour à la liste des actionnaires
      }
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
      
        // En-tête du PDF avec un titre bien centré
        doc.setFontSize(20);
        doc.setFont('helvetica', 'bold');
        doc.text('Rapport de l\'Entreprise', 105, 20, { align: 'center' });
      
        // Ajouter un sous-titre pour introduire les informations de l'entreprise
        let yOffset = 40;
        yOffset = addText('Informations Générales', yOffset, 16, true, '#2e6da4');
      
        // Données de l'entreprise
        yOffset = addText('Nom de l\'Entreprise: ' + this.entreprise?.denominationSociale, yOffset, 12);
        yOffset = addText('Chiffre d\'Affaires: ' + this.entreprise?.chiffreAffaire, yOffset, 12);
        yOffset = addText('Total CA: ' + this.entreprise?.totalCA, yOffset, 12);
        yOffset = addText('Total Activité: ' + this.entreprise?.totalActivite, yOffset, 12);
        yOffset = addText('Code Postal: ' + this.entreprise?.codePostal, yOffset, 12);
        yOffset = addText('Ville: ' + this.entreprise?.ville, yOffset, 12);
        yOffset = addText('Exercice Clos: ' + this.entreprise?.exerciceClos, yOffset, 12);
        yOffset = addText('Numéro Télé-déclarant: ' + this.entreprise?.numeroTeledeclarant, yOffset, 12);
        yOffset = addText('Sigle: ' + this.entreprise?.sigle, yOffset, 12);
        yOffset = addText('Durée: ' + this.entreprise?.duree, yOffset, 12);
        yOffset = addText('Pourcentage Activité Hors Taxe: ' + this.entreprise?.pactiviteHorstaxe, yOffset, 12);
        yOffset = addText('Nombre D\'Etablissements Dans le pays : ' + this.entreprise?.nep, yOffset, 12);
        yOffset = addText('Nombre D\'Etablissement Hors du PAys: ' + this.entreprise?.nehp, yOffset, 12);
        yOffset = addText('Forme Juridique: ' + this.entreprise?.fj, yOffset, 12);
        yOffset = addText('Regime Fiscal: ' + this.entreprise?.rf, yOffset, 12);
        yOffset = addText('Pays du Siège Social: ' + this.entreprise?.pss, yOffset, 12);
        yOffset = addText('Entreprise Sous Control Public Nationnal: ' + (this.entreprise?.escpn ? 'Oui' : 'Non'), yOffset, 12);
        yOffset = addText('Entreprise Sous Control Public: ' + (this.entreprise?.escp ? 'Oui' : 'Non'), yOffset, 12);
        yOffset = addText('Entreprise Sous Control Privé Etranger: ' + (this.entreprise?.escpe ? 'Oui' : 'Non'), yOffset, 12);
        yOffset = addText('Premiere Année D\'exerice Dans Le Pays: ' + this.entreprise?.paep, yOffset, 12);
        yOffset = addText('Adresse: ' + this.entreprise?.adresse, yOffset, 12);
        yOffset = addText('NIF: ' + this.entreprise?.nif, yOffset, 12);
        yOffset = addText('Téléphone: ' + this.entreprise?.telephone, yOffset, 12);
        yOffset = addText('Email: ' + this.entreprise?.email, yOffset, 12);
      
        // Ajouter une ligne de séparation moderne
        yOffset = addText(' ', yOffset, 12);
        doc.setLineWidth(0.5);
        doc.line(10, yOffset, 200, yOffset);  // Ligne de séparation
      
        // Ajouter la section des dirigeants
        yOffset = addText('Dirigeants:', yOffset + 10, 14, true, '#2e6da4');
        this.dirigeants.forEach(dirigeant => {
          yOffset = addText('- ' + dirigeant.nom + ' (' + dirigeant.qualite + ')', yOffset, 12);
        });
      
        // Ajouter la section des actionnaires
        yOffset = addText('Actionnaires:', yOffset + 10, 14, true, '#2e6da4');
        this.actionnaires.forEach(actionnaire => {
          yOffset = addText('- ' + actionnaire.nom + ' ' + actionnaire.prenom + ' (Capital: ' + actionnaire.capitalM + ')', yOffset, 12);
        });
      
        // Ajouter la section des activités
        yOffset = addText('Activités:', yOffset + 10, 14, true, '#2e6da4');
        this.activites.forEach(activite => {
          yOffset = addText('- ' + activite.designation + ' (Code: ' + activite.codeNomenclature + ')', yOffset, 12);
        });
      
        // Ajouter la section des filiales
        yOffset = addText('Filiales:', yOffset + 10, 14, true, '#2e6da4');
        this.filiales.forEach(filiale => {
          yOffset = addText('- ' + filiale.designation + ' (Capital: ' + filiale.capitalM + ')', yOffset, 12);
        });
      
        // Ajouter la section des membres du conseil
        yOffset = addText('Membres du Conseil:', yOffset + 10, 14, true, '#2e6da4');
        this.membres.forEach(membre => {
          yOffset = addText('- ' + membre.nom + ' ' + membre.prenom + ' (' + membre.qualite + ')', yOffset, 12);
        });
      
        // Ajouter une ligne de séparation avant la fin
        yOffset = addText(' ', yOffset, 12);
        doc.line(10, yOffset, 200, yOffset);  // Ligne de séparation
      
        // Prévisualiser le PDF dans un nouvel onglet
        const pdfOutput = doc.output('blob');
        const pdfUrl = URL.createObjectURL(pdfOutput);
        window.open(pdfUrl, '_blank');
      }
      

generateExcel(): void {
  // Créer une nouvelle feuille de calcul
  const wb = XLSX.utils.book_new();
  const wsData = [];

  // Titre du rapport
  wsData.push(['Rapport de l\'Entreprise']);
  wsData.push(['']);  // Ajouter une ligne vide pour séparer le titre des données

  // Informations de l'entreprise
  wsData.push(['Informations Générales']);
  wsData.push(['Nom de l\'Entreprise:', this.entreprise?.denominationSociale]);
  wsData.push(['Chiffre d\'Affaires:', this.entreprise?.chiffreAffaire]);
  wsData.push(['Total CA:', this.entreprise?.totalCA]);
  wsData.push(['Total Activité:', this.entreprise?.totalActivite]);
  wsData.push(['Code Postal:', this.entreprise?.codePostal]);
  wsData.push(['Ville:', this.entreprise?.ville]);
  wsData.push(['Exercice Clos:', this.entreprise?.exerciceClos]);
  wsData.push(['Numéro Télé-déclarant:', this.entreprise?.numeroTeledeclarant]);
  wsData.push(['Sigle:', this.entreprise?.sigle]);
  wsData.push(['Durée:', this.entreprise?.duree]);
  wsData.push(['Pourcentage Activité Hors Taxe:', this.entreprise?.pactiviteHorstaxe]);
  wsData.push(['Nombre D\'Etablissements Dans le pays:', this.entreprise?.nep]);
  wsData.push(['Nombre D\'Etablissement Hors du Pays:', this.entreprise?.nehp]);
  wsData.push(['Forme Juridique:', this.entreprise?.fj]);
  wsData.push(['Régime Fiscal:', this.entreprise?.rf]);
  wsData.push(['Pays du Siège Social:', this.entreprise?.pss]);
  wsData.push(['Entreprise Sous Contrôle Public National:', this.entreprise?.escpn ? 'Oui' : 'Non']);
  wsData.push(['Entreprise Sous Contrôle Public:', this.entreprise?.escp ? 'Oui' : 'Non']);
  wsData.push(['Entreprise Sous Contrôle Privé Étranger:', this.entreprise?.escpe ? 'Oui' : 'Non']);
  wsData.push(['Première Année D\'Exercice Dans Le Pays:', this.entreprise?.paep]);
  wsData.push(['Adresse:', this.entreprise?.adresse]);
  wsData.push(['NIF:', this.entreprise?.nif]);
  wsData.push(['Téléphone:', this.entreprise?.telephone]);
  wsData.push(['Email:', this.entreprise?.email]);

  wsData.push(['']);  // Ligne vide pour séparer les sections

  // Dirigeants
  wsData.push(['Dirigeants:']);
  this.dirigeants.forEach(dirigeant => {
    wsData.push([dirigeant.nom + ' (' + dirigeant.qualite + ')']);
  });

  wsData.push(['']);  // Ligne vide

  // Actionnaires
  wsData.push(['Actionnaires:']);
  this.actionnaires.forEach(actionnaire => {
    wsData.push([actionnaire.nom + ' ' + actionnaire.prenom + ' (Capital: ' + actionnaire.capitalM + ')']);
  });

  wsData.push(['']);  // Ligne vide

  // Activités
  wsData.push(['Activités:']);
  this.activites.forEach(activite => {
    wsData.push([activite.designation + ' (Code: ' + activite.codeNomenclature + ')']);
  });

  wsData.push(['']);  // Ligne vide

  // Filiales
  wsData.push(['Filiales:']);
  this.filiales.forEach(filiale => {
    wsData.push([filiale.designation + ' (Capital: ' + filiale.capitalM + ')']);
  });

  wsData.push(['']);  // Ligne vide

  // Membres du Conseil
  wsData.push(['Membres du Conseil:']);
  this.membres.forEach(membre => {
    wsData.push([membre.nom + ' ' + membre.prenom + ' (' + membre.qualite + ')']);
  });

  // Convertir les données en feuille de calcul Excel
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Ajouter la feuille à notre livre de travail
  XLSX.utils.book_append_sheet(wb, ws, 'Rapport de l\'Entreprise');

  // Exporter le fichier Excel
  XLSX.writeFile(wb, 'Rapport_Entreprise.xlsx');
}

}
