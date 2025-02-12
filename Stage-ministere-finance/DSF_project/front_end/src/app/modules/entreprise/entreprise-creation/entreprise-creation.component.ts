import { FilialeService } from './../../filiale/filiale.service';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ActionnaireDtoResponse, ActionnaireDtoResquest, ActiviteDtoRequest, ActiviteDtoResponse, DirigeantDtoRequest, DirigeantDtoResponse, EntrepriseDtoRequest, EntrepriseDtoResponse, FilialeDtoRequest, FilialeDtoResponse, MembreCaDtoRequest, MembreCaDtoResponse } from 'src/app/services/models';
import { ActionnaireControllerService, ActiviteControllerService, DirigeantControllerService, EntrepriseControllerService, FilialeControllerService, MembreCaControllerService } from 'src/app/services/services';
import Swal from 'sweetalert2';  // Importation de SweetAlert2

@Component({
  selector: 'app-entreprise-creation',
  templateUrl: './entreprise-creation.component.html',
  styleUrls: ['./entreprise-creation.component.scss'],
})
export class EntrepriseCreationComponent {
  entrepriseForm: FormGroup;
  entrepriseId:number=0;
  actionnairesList: ActionnaireDtoResquest[] = []; // Liste des actionnaires
  filialesList: FilialeDtoRequest[] = []; // Liste des filiales
  dirigeantsList: DirigeantDtoRequest[] = []; // Liste des dirigeants
  membreConseilsList:MembreCaDtoRequest[]=[];
  activiteList:ActiviteDtoRequest[]=[];

  newActionnaire : ActionnaireDtoResquest= {
    nom: '',
    prenom: '',
    nationalite: '',
    capitalM: 0,
    entrepriseId:0
  };

  newFiliale : FilialeDtoRequest = {
    designation: '',
    nationalite: '',
    nif: '',
    capitalM: 0,
    entrepriseId:0
  };

  newDirigeant : DirigeantDtoRequest = {
    nom: '',
    prenom: '',
    qualite: '',
    adresse: '',
    entrepriseId:0

  };
  newMembreConseil:MembreCaDtoRequest={
    nom:'',
    prenom:'',
    adresse:'',
    qualite:'',
    entrepriseId:0

  }
  newActivite : ActiviteDtoRequest={
    designation:'',
    codeNomenclature:''
  }
  constructor(
    private fb: FormBuilder, private activetedRoute: ActivatedRoute, 
    private router: Router, 
    private entrepriseSerivce:EntrepriseControllerService,
    private activiteService:ActiviteControllerService,
    private filialeService: FilialeControllerService,
    private membreCAService : MembreCaControllerService,
    private dirigeantService: DirigeantControllerService,
    private actionnaireService: ActionnaireControllerService) {
    //Ajout de chiffre d'affaire
    this.entrepriseForm = this.fb.group({
      chiffreAffaire: [1000, [Validators.required, Validators.min(1)]],
      denominationSociale: ['nita', Validators.required],
      totalCA: [30000, [Validators.required, Validators.min(1)]],
      totalActivite: [123000,[Validators.required, Validators.min(1)]],
      codePostal: ['code postal', Validators.required],
      ville: ['ville', Validators.required],
      exerciceClos: ['exercice clos', Validators.required],
      numeroTeledeclarant: [900000, Validators.required],
      sigle: ['nt'],
      duree: [6, Validators.required],
      pactiviteHorstaxe: ['prix', Validators.required],
      nEP: [90, [Validators.required, Validators.min(1)]],
      nEHP: [60, Validators.required],
      fJ: ['SARL', Validators.required],
      rF: ['Réel Simplifié', Validators.required],
      pSS: ['67', Validators.required],
      eSCPN: [true, Validators.required],
      eSCP: [true, Validators.required],
      eSCPE: [true, Validators.required],
      pAEP: [1999, [Validators.required, Validators.min(1800), Validators.max(2100)]],
      adresse: ['adresse', Validators.required],
      nif: ['niff', Validators.required],
      telephone: ['telephone', Validators.required],
      email: ['email@gmail.com', [Validators.required, Validators.email]],
      filiale: this.fb.group({
        designation: ['designation', Validators.required],
        nationalite: ['nationalite', Validators.required],
        nif: ['nif', Validators.required],
        capitalM: [500000, [Validators.required, Validators.min(1)]],
      }),
      actionnaire: this.fb.group({
        nom: ['Nouroudine', Validators.required],
        prenom: ['Soumana', Validators.required],
        nationalite: ['Nigerienne', Validators.required],
        capitalM: [200000, [Validators.required, Validators.min(1)]],
      }),
      dirigeant: this.fb.group({
        nom: ['Soumana Hama', Validators.required],
        prenom: ['Nouroudine', Validators.required],
        qualite: ['PDG', Validators.required],
        adresse: ['adresse', Validators.required],
      }),
      membreConseil:this.fb.group({
        nom: ['soumana', Validators.required],
        prenom: ['nouroudine', Validators.required],
        adresse: ['adresse', Validators.required],
        qualite: ['pdg', Validators.required]
      }),
      activite:this.fb.group({
        designation: ['designation', Validators.required],
        codeNomenclature: ['codeNomenclature', Validators.required]
      })
    });
  }

  // Méthodes pour gérer les actionnaires
  addActionnaire() {
    if (this.isActionnaireValid()) {
      this.actionnairesList.push({ ...this.newActionnaire });
      this.resetActionnaireForm();
    } else {
      Swal.fire({
        icon: 'error', // Icône d'erreur (peut être 'success', 'warning', 'info', 'question')
        title: 'Erreur!',
        text: "Veuillez remplir correctement tous les champs pour l'actionnaire.",
        background: '#f8d7da',  // Couleur de fond (un rose pâle pour les erreurs)
        color: '#721c24',  // Couleur du texte (rouge foncé pour l'erreur)
        iconColor: '#dc3545',  // Couleur de l'icône (rouge pour les erreurs)
        confirmButtonColor: '#dc3545',  // Couleur du bouton de confirmation (bouton rouge pour l'erreur)
        confirmButtonText: 'Compris',  // Texte du bouton de confirmation
        timer: 3000,  // Optionnel : délai avant la fermeture automatique de l'alerte (en millisecondes)
        showClass: {
          popup: 'animate__animated animate__fadeInDown'  // Animation d'entrée de l'alerte
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'  // Animation de sortie de l'alerte
        }
      });
          }
  }

  removeActionnaire(index: number) {
    this.actionnairesList.splice(index, 1);
  }

  resetActionnaireForm() {
    this.entrepriseForm.get('actionnaire')!.reset({
      nom: '',
      prenom: '',
      nationalite: '',
      capitalM: 0,
    });
  }
  isActionnaireValid() {
    const actionnaire = this.entrepriseForm.get('actionnaire')!.value;
    this.newActionnaire = { ...actionnaire };
    return (
      typeof actionnaire.nom === 'string' && actionnaire.nom.trim().length > 0 &&
      typeof actionnaire.prenom === 'string' && actionnaire.prenom.trim().length > 0 &&
      typeof actionnaire.nationalite === 'string' && actionnaire.nationalite.trim().length > 0 &&
      typeof actionnaire.capitalM === 'number' && actionnaire.capitalM > 0     );
  }
  // Méthodes pour gérer les filiales
  addFiliale() {
    if (this.isFilialeValid()) {
      this.filialesList.push({ ...this.newFiliale });
      this.resetFilialeForm();
    } else {
      Swal.fire({
        icon: 'error', // Icône d'erreur (peut être 'success', 'warning', 'info', 'question')
        title: 'Erreur!',
        text: "Veuillez remplir correctement tous les champs pour la filiale.",
        background: '#f8d7da',  // Couleur de fond (un rose pâle pour les erreurs)
        color: '#721c24',  // Couleur du texte (rouge foncé pour l'erreur)
        iconColor: '#dc3545',  // Couleur de l'icône (rouge pour les erreurs)
        confirmButtonColor: '#dc3545',  // Couleur du bouton de confirmation (bouton rouge pour l'erreur)
        confirmButtonText: 'Compris',  // Texte du bouton de confirmation
        timer: 3000,  // Optionnel : délai avant la fermeture automatique de l'alerte (en millisecondes)
        showClass: {
          popup: 'animate__animated animate__fadeInDown'  // Animation d'entrée de l'alerte
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'  // Animation de sortie de l'alerte
        }
      });
    }
  }

  removeFiliale(index: number) {
    this.filialesList.splice(index, 1);
  }

  resetFilialeForm() {
    this.entrepriseForm.get('filiale')!.reset({
      designation: '',
      nationalite: '',
      nif: '',
      capitalM: 0,
    });
  }

  isFilialeValid() {
    const filiale = this.entrepriseForm.get('filiale')!.value;
    this.newFiliale = { ...filiale };
    return (
      typeof filiale.designation === 'string' && filiale.designation.trim().length > 0 &&
      typeof filiale.nationalite === 'string' && filiale.nationalite.trim().length > 0 &&
      typeof filiale.nif === 'string' && filiale.nif.trim().length > 0 &&
      typeof filiale.capitalM === 'number' && filiale.capitalM > 0
    );
  }
  

  // Méthodes pour gérer les dirigeants
  addDirigeant() {
    if (this.isDirigeantValid()) {
      this.dirigeantsList.push({ ...this.newDirigeant }); // Ajouter une copie
      this.resetDirigeantForm(); // Réinitialiser le formulaire
    } else {
      Swal.fire({
        icon: 'error', // Icône d'erreur (peut être 'success', 'warning', 'info', 'question')
        title: 'Erreur!',
        text: "Veuillez remplir correctement tous les champs pour le dirigeant.",
        background: '#f8d7da',  // Couleur de fond (un rose pâle pour les erreurs)
        color: '#721c24',  // Couleur du texte (rouge foncé pour l'erreur)
        iconColor: '#dc3545',  // Couleur de l'icône (rouge pour les erreurs)
        confirmButtonColor: '#dc3545',  // Couleur du bouton de confirmation (bouton rouge pour l'erreur)
        confirmButtonText: 'Compris',  // Texte du bouton de confirmation
        timer: 3000,  // Optionnel : délai avant la fermeture automatique de l'alerte (en millisecondes)
        showClass: {
          popup: 'animate__animated animate__fadeInDown'  // Animation d'entrée de l'alerte
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'  // Animation de sortie de l'alerte
        }
      });
    }
  }
  
  removeDirigeant(index: number) {
    this.dirigeantsList.splice(index, 1); // Supprimer le dirigeant
  }
  
  resetDirigeantForm() {
    // Réinitialiser tous les contrôles du dirigeant à des valeurs vides
    this.entrepriseForm.get('dirigeant.nom')!.setValue('');
    this.entrepriseForm.get('dirigeant.prenom')!.setValue('');
    this.entrepriseForm.get('dirigeant.qualite')!.setValue('');
    this.entrepriseForm.get('dirigeant.adresse')!.setValue('');
  }
  
  isDirigeantValid() {
    const dirigeant = this.entrepriseForm.get('dirigeant')!.value; // Récupérer les valeurs du groupe 'dirigeant'
  
    // Mettre à jour le dirigeant temporaire
    this.newDirigeant = { ...dirigeant };
  
    // Vérifier les conditions
    return (
      typeof dirigeant.nom === 'string' && dirigeant.nom.trim().length > 0 &&
      typeof dirigeant.prenom === 'string' && dirigeant.prenom.trim().length > 0 &&
      typeof dirigeant.qualite === 'string' && dirigeant.qualite.trim().length > 0 &&
      typeof dirigeant.adresse === 'string' && dirigeant.adresse.trim().length > 0
    );
  }
  // Méthodes pour gérer les membres 
  addMembreConseil() {
    if (this.isMembreConseilValid()) {
      this.membreConseilsList.push({ ...this.newMembreConseil }); // Ajouter une copie
      this.resetMembreConseilForm(); // Réinitialiser le formulaire
    } else {
      Swal.fire({
        icon: 'error', // Icône d'erreur (peut être 'success', 'warning', 'info', 'question')
        title: 'Erreur!',
        text: "Veuillez remplir correctement tous les champs pour le membre du conseil.",
        background: '#f8d7da',  // Couleur de fond (un rose pâle pour les erreurs)
        color: '#721c24',  // Couleur du texte (rouge foncé pour l'erreur)
        iconColor: '#dc3545',  // Couleur de l'icône (rouge pour les erreurs)
        confirmButtonColor: '#dc3545',  // Couleur du bouton de confirmation (bouton rouge pour l'erreur)
        confirmButtonText: 'Compris',  // Texte du bouton de confirmation
        timer: 3000,  // Optionnel : délai avant la fermeture automatique de l'alerte (en millisecondes)
        showClass: {
          popup: 'animate__animated animate__fadeInDown'  // Animation d'entrée de l'alerte
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'  // Animation de sortie de l'alerte
        }
      });
    }
  }
  
  removeMembreConseil(index: number) {
    this.membreConseilsList.splice(index, 1); // Supprimer le dirigeant
  }
  
  resetMembreConseilForm() {
    // Réinitialiser tous les contrôles du dirigeant à des valeurs vides
    this.entrepriseForm.get('membreConseil.nom')!.setValue('');
    this.entrepriseForm.get('membreConseil.prenom')!.setValue('');
    this.entrepriseForm.get('membreConseil.qualite')!.setValue('');
    this.entrepriseForm.get('membreConseil.adresse')!.setValue('');
  }
  
  isMembreConseilValid() {
    const membreConseil = this.entrepriseForm.get('membreConseil')!.value; // Récupérer les valeurs du groupe 'dirigeant'
  
    // Mettre à jour le dirigeant temporaire
    this.newMembreConseil = { ...membreConseil};
    console.log(membreConseil)
    
    // Vérifier les conditions
    return (
      typeof membreConseil.nom === 'string' && membreConseil.nom.trim().length > 0 &&
      typeof membreConseil.prenom === 'string' && membreConseil.prenom.trim().length > 0 &&
      typeof membreConseil.adresse === 'string' && membreConseil.adresse.trim().length > 0 &&
      typeof membreConseil.qualite === 'string' && membreConseil.qualite.trim().length > 0 

    );
  }

// Méthodes pour gérer les activite 
addActivite() {
  if (this.isActiviteValid()) {
    this.activiteList.push({ ...this.newActivite }); // Ajouter une copie
    this.resetActiviteForm(); // Réinitialiser le formulaire
  } else {
    Swal.fire({
      icon: 'error', // Icône d'erreur (peut être 'success', 'warning', 'info', 'question')
      title: 'Erreur!',
      text: "Veuillez remplir correctement tous les champs pour l\'activite.",
      background: '#f8d7da',  // Couleur de fond (un rose pâle pour les erreurs)
      color: '#721c24',  // Couleur du texte (rouge foncé pour l'erreur)
      iconColor: '#dc3545',  // Couleur de l'icône (rouge pour les erreurs)
      confirmButtonColor: '#dc3545',  // Couleur du bouton de confirmation (bouton rouge pour l'erreur)
      confirmButtonText: 'Compris',  // Texte du bouton de confirmation
      timer: 3000,  // Optionnel : délai avant la fermeture automatique de l'alerte (en millisecondes)
      showClass: {
        popup: 'animate__animated animate__fadeInDown'  // Animation d'entrée de l'alerte
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp'  // Animation de sortie de l'alerte
      }
    });
  }
}

removeActivite(index: number) {
  this.activiteList.splice(index, 1); // Supprimer le dirigeant
}

resetActiviteForm() {
  // Réinitialiser tous les contrôles du dirigeant à des valeurs vides
  this.entrepriseForm.get('activite.designation')!.setValue('');
  this.entrepriseForm.get('activite.codeNomenclature')!.setValue('');
}

isActiviteValid() {
  const activite = this.entrepriseForm.get('activite')!.value; // Récupérer les valeurs du groupe 'dirigeant'

  // Mettre à jour le dirigeant temporaire
  this.newActivite = { ...activite};
  
  // Vérifier les conditions
  return (
    typeof activite.designation === 'string' && activite.designation.trim().length > 0 &&
    typeof activite.codeNomenclature === 'string' && activite.codeNomenclature.trim().length > 0   
  );
}
 /*getInvalidControls(form: FormGroup, parentKey = '') {
  Object.keys(form.controls).forEach(key => {
    const control = form.get(key);
    const fullKey = parentKey ? `${parentKey}.${key}` : key;
    
    if (control instanceof FormGroup) {
      this.getInvalidControls(control, fullKey); // Vérifier les sous-groupes
    } else if (control?.invalid) {
      console.log(`Champ invalide: ${fullKey}`, control.errors);
    }
  });
}*/

saveEntreprise(entreprise: EntrepriseDtoRequest) {
  return new Observable<EntrepriseDtoResponse>((observer) => {
    this.entrepriseSerivce.save1({ body: entreprise }).subscribe(
      {
        next: (response: EntrepriseDtoResponse) => {
          this.entrepriseId = response.id!;
          console.log('ENTREPRISE ADD BY ID IN RESPONSE :', this.entrepriseId);
          observer.next(response);
          observer.complete();
        },
        error: (e) => {
          console.error(e);
          if (e.error.validationErrors) {
            console.log('Erreur de validation');
          } else {
            console.log('Erreur');
          }
          observer.error(e);
        }
      }
    );
  });
}

savedActionnaires() {
  console.log('ID ENTREPRISE FROM ACTIONNAIRE :' + this.entrepriseId);
  return Observable.create((observer:any) => {
    for (const actionnaire of this.actionnairesList) {
      actionnaire.entrepriseId = this.entrepriseId;
      this.actionnaireService.save5({ body: actionnaire }).subscribe(
        {
          next: (response: ActionnaireDtoResponse) => {
            console.log('Actionnaire ajouté avec succès:', response.id);
          },
          error: (e) => {
            console.error(e);
            observer.error(e);
          }
        }
      );
    }
    observer.complete();
  });
}

savedActivites() {
  console.log('ID ENTREPRISE FROM ACTIVITE :' + this.entrepriseId);
  return Observable.create((observer:any) => {
    for (const activite of this.activiteList) {
      activite.entrepriseId = this.entrepriseId;
      this.activiteService.save4({ body: activite }).subscribe(
        {
          next: (response: ActiviteDtoResponse) => {
            console.log('Activité ajouté avec succès:', response);
          },
          error: (e) => {
            console.error(e);
            observer.error(e);
          }
        }
      );
    }
    observer.complete();
  });
}

savedDirigeant() {
  console.log('ID ENTREPRISE FROM DIRIGEANT :' + this.entrepriseId);
  return Observable.create((observer:any) => {
    for (const dirigeant of this.dirigeantsList) {
      dirigeant.entrepriseId = this.entrepriseId;
      this.dirigeantService.save2({ body: dirigeant }).subscribe(
        {
          next: (response: DirigeantDtoResponse) => {
            console.log('Dirigeant ajouté avec succès:', response);
          },
          error: (e) => {
            console.error(e);
            observer.error(e);
          }
        }
      );
    }
    observer.complete();
  });
}

savedFiliales() {
  console.log('ID ENTREPRISE FROM FILIALE :' + this.entrepriseId);
  return Observable.create((observer:any) => {
    for (const filiale of this.filialesList) {
      filiale.entrepriseId = this.entrepriseId;
      this.filialeService.save({ body: filiale }).subscribe(
        {
          next: (response: FilialeDtoResponse) => {
            console.log('Filiale ajouté avec succès:', response);
          },
          error: (e) => {
            console.error(e);
            observer.error(e);
          }
        }
      );
    }
    observer.complete();
  });
}

savedMembreCAs() {
  console.log('ID ENTREPRISE FROM MEMBRE CA :' + this.entrepriseId);
  return Observable.create((observer:any) => {
    for (const membre of this.membreConseilsList) {
      membre.entrepriseId = this.entrepriseId;
      this.membreCAService.save3({ body: membre }).subscribe(
        {
          next: (response: MembreCaDtoResponse) => {
            console.log('Membre CA ajouté avec succès:', response);
          },
          error: (e) => {
            console.error(e);
            observer.error(e);
          }
        }
      );
    }
    observer.complete();
  });
}

async saveEntrepriseData(entreprise: EntrepriseDtoRequest) {
  try {
    // Sauvegarde de l'entreprise et attente de l'ID généré
    const entrepriseResponse = await this.saveEntreprise(entreprise).toPromise();
    this.entrepriseId = entrepriseResponse?.id!;

    // Sauvegarde des autres données seulement après la création de l'entreprise
    if (this.actionnairesList.length !== 0) {
      await this.savedActionnaires().toPromise();
    }

    if (this.activiteList.length != 0) {
      await this.savedActivites().toPromise();
    }

    if (this.dirigeantsList.length != 0) {
      await this.savedDirigeant().toPromise();
    }

    if (this.filialesList.length != 0) {
      await this.savedFiliales().toPromise();
    }

    if (this.membreConseilsList.length != 0) {
      await this.savedMembreCAs().toPromise();
    }

    console.log('Entreprise et toutes les informations associées ont été ajoutées avec succès');
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement:', error);
    Swal.fire('Erreur!', 'Il y a eu un problème avec l\'enregistrement de l\'entreprise.', 'error');
  }
}

// Méthode pour soumettre le formulaire principal
onSubmit() {
  const entrepriseFormValidation = [
    'adresse', 'chiffreAffaire', 'codePostal', 'denominationSociale', 'duree', 'email',
    'eSCP', 'eSCPE', 'eSCPN', 'exerciceClos', 'fJ', 'nEHP', 'nEP', 'nif',
    'numeroTeledeclarant', 'pactiviteHorstaxe', 'pAEP', 'pSS', 'rF', 'sigle',
    'telephone', 'totalActivite', 'totalCA', 'ville'
  ];

  let allValid = true;

  entrepriseFormValidation.forEach(c => {
    const control = this.entrepriseForm.get(c);
    if (control?.invalid) {
      allValid = false;
      console.log(`Champ invalide: ${c}`, control.errors);
    }
  });

  if (allValid && this.actionnairesList.length !== 0 && this.activiteList.length != 0 && this.membreConseilsList.length != 0 && this.filialesList.length != 0 && this.dirigeantsList.length != 0) {
    const entreprise: EntrepriseDtoRequest = {
      adresse: this.entrepriseForm.get('adresse')?.value,
      chiffreAffaire: this.entrepriseForm.get('chiffreAffaire')?.value,
      codePostal: this.entrepriseForm.get('codePostal')?.value,
      denominationSociale: this.entrepriseForm.get('denominationSociale')?.value,
      duree: this.entrepriseForm.get('duree')?.value,
      email: this.entrepriseForm.get('email')?.value,
      escp: this.entrepriseForm.get('eSCP')?.value,
      escpe: this.entrepriseForm.get('eSCPE')?.value,
      escpn: this.entrepriseForm.get('eSCPN')?.value,
      exerciceClos: this.entrepriseForm.get('exerciceClos')?.value,
      fj: this.entrepriseForm.get('fJ')?.value,
      nehp: this.entrepriseForm.get('nEHP')?.value,
      nep: this.entrepriseForm.get('nEP')?.value,
      nif: this.entrepriseForm.get('nif')?.value,
      numeroTeledeclarant: this.entrepriseForm.get('numeroTeledeclarant')?.value,
      pactiviteHorstaxe: this.entrepriseForm.get('pactiviteHorstaxe')?.value,
      paep: this.entrepriseForm.get('pAEP')?.value,
      pss: this.entrepriseForm.get('pSS')?.value,
      rf: this.entrepriseForm.get('rF')?.value,
      sigle: this.entrepriseForm.get('sigle')?.value,
      telephone: this.entrepriseForm.get('telephone')?.value,
      totalActivite: this.entrepriseForm.get('totalActivite')?.value,
      totalCA: this.entrepriseForm.get('totalCA')?.value,
      ville: this.entrepriseForm.get('ville')?.value,
    };

    this.saveEntrepriseData(entreprise).then(() => {
      Swal.fire('Ajouté!', `${entreprise.denominationSociale} a été ajouté avec succès.`, 'success');
      this.router.navigate(['/entreprise']); // Redirection vers la liste
    });
  } else {
    Swal.fire('Erreur!', 'Veuillez remplir tous les champs obligatoires.', 'error');
  }
}

  resetForm() {
    /*this.entrepriseForm.reset();
    this.actionnairesList = [];
    this.filialesList = [];
    this.dirigeantsList = [];
    this.newActionnaire = {
      nom: '',
      prenom: '',
      nationalite: '',
      capitalM: 0,
      entrepriseId:0
    };
    this.newFiliale = {
      designation: '',
      nationalite: '',
      nif: '',
      capitalM: 0,
      entrepriseId:0
    };
    this.newDirigeant = {
      nom: '',
      prenom: '',
      qualite: '',
      adresse: '',
      entrepriseId:0
    };*/
  }
  onCancel() {
    this.router.navigate(['/entreprise']);  // Retour à la liste des actionnaires
  }
}
