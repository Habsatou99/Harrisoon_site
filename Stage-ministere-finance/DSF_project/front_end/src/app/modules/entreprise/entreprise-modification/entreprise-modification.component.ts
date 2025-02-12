import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ActionnaireDtoResquest, FilialeDtoRequest, DirigeantDtoRequest, MembreCaDtoRequest, ActiviteDtoRequest, EntrepriseDtoRequest, EntrepriseDtoResponse, ActionnaireDtoResponse, ActiviteDtoResponse, DirigeantDtoResponse } from 'src/app/services/models';
import { EntrepriseControllerService} from 'src/app/services/services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-entreprise-modification',
  templateUrl: './entreprise-modification.component.html',
  styleUrls: ['./entreprise-modification.component.scss']
})
export class EntrepriseModificationComponent implements OnInit {
  entrepriseForm: FormGroup;
    entrepriseId:number=0;
    entreprise?: EntrepriseDtoResponse;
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
      private entrepriseService:EntrepriseControllerService,
      ) {
      this.entrepriseForm = this.fb.group({
        chiffreAffaire: [0, [Validators.required, Validators.min(1)]],
      denominationSociale: ['', Validators.required],
      totalCA: [0, [Validators.required, Validators.min(1)]],
      totalActivite: [0, [Validators.required, Validators.min(1)]],
      codePostal: ['', Validators.required],
      ville: ['', Validators.required],
      exerciceClos: ['', Validators.required],
      numeroTeledeclarant: [0, Validators.required],
      sigle: [''],
      duree: [0, Validators.required],
      pactiviteHorstaxe: ['', Validators.required],
      nEP: [0, [Validators.required, Validators.min(1)]],
      nEHP: [0, Validators.required],
      fJ: ['', Validators.required],
      rF: ['', Validators.required],
      pSS: ['', Validators.required],
      eSCPN: [true, Validators.required],
      eSCP: [true, Validators.required],
      eSCPE: [true, Validators.required],
      pAEP: [0, [Validators.required, Validators.min(1800), Validators.max(2100)]],
      adresse: ['', Validators.required],
      nif: ['', Validators.required],
      telephone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
    }

    ngOnInit(): void {
      this.entrepriseId = this.activetedRoute.snapshot.params['id'];
      console.log(this.entrepriseId);
      this.loadEntreprise();
      
    }
    loadEntreprise(): void {
    
      this.entrepriseService.getById1({id:this.entrepriseId}).subscribe({
        next: (entreprise: EntrepriseDtoResponse) => {
          this.entreprise = entreprise;
          console.log("ENTREPRISE DATA : "+this.entreprise)
          this.entrepriseForm.patchValue({
            id:this.entrepriseId,
            chiffreAffaire: this.entreprise.chiffreAffaire,
            denominationSociale: this.entreprise.denominationSociale,
            totalCA: this.entreprise.totalCA,
            totalActivite: this.entreprise.totalActivite,
            codePostal: this.entreprise.codePostal,
            ville: this.entreprise.ville,
            exerciceClos: this.entreprise.exerciceClos,
            numeroTeledeclarant: this.entreprise.numeroTeledeclarant,
            sigle: this.entreprise.sigle,
            duree: this.entreprise.duree,
            pactiviteHorstaxe: this.entreprise.pactiviteHorstaxe,
            nEP: this.entreprise.nep,
            nEHP: this.entreprise.nehp,
            fJ: this.entreprise.fj,
            rF: this.entreprise.rf,
            pSS: this.entreprise.pss,
            eSCPN: this.entreprise.escpn,
            eSCP: this.entreprise.escp,
            eSCPE: this.entreprise.escpe,
            pAEP: this.entreprise.paep,
            adresse: this.entreprise.adresse,
            nif: this.entreprise.nif,
            telephone: this.entreprise.telephone,
            email: this.entreprise.email,
          });
          //this.filteredEntreprises = [...this.entreprises];
        },
        error: (e) => {
          console.error(e);
          //TODO
        },
      });
    }

    
  updateEntreprise(entreprise: EntrepriseDtoRequest) {
    console.log('ENTREPRISE ID : ' + entreprise.id)

    return  this.entrepriseService.update1({body:entreprise}).subscribe(
      {
        next: (response: EntrepriseDtoResponse) => {
          console.log('ENTREPRISE ADD BY ID IN RESPONSE :', response.id);
        },
        error: (e) => {
          console.error(e);
          if(e.error.validationErrors){
            console.log('Erreur de validation');
          } else{
            console.log('Erreur');
          }
          //Swal.fire('Erreur!', 'Il y a eu une erreur lors de l\'ajout.', 'error');
        }
      }
    );
  }
 
    onUpdate() {
      //this.getInvalidControls(this.entrepriseForm);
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
      
      console.log('Tous les champs définis dans entreprise sont valides:', allValid);
  
      if (allValid) {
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
          id: this.entrepriseId,
          nehp: this.entrepriseForm.get('nEHP')?.value,
          nep:this.entrepriseForm.get('nEP')?.value,
          nif: this.entrepriseForm.get('nif')?.value,
          numeroTeledeclarant: this.entrepriseForm.get('numeroTeledeclarant')?.value,
          pactiviteHorstaxe:this.entrepriseForm.get('pactiviteHorstaxe')?.value,
          paep: this.entrepriseForm.get('pAEP')?.value,
          pss: this.entrepriseForm.get('pSS')?.value,
          rf: this.entrepriseForm.get('rF')?.value, 
          sigle: this.entrepriseForm.get('sigle')?.value,
          telephone: this.entrepriseForm.get('telephone')?.value,
          totalActivite: this.entrepriseForm.get('totalActivite')?.value,
          totalCA: this.entrepriseForm.get('totalCA')?.value,
          ville: this.entrepriseForm.get('ville')?.value,
  
        }
        this.updateEntreprise(entreprise);
        Swal.fire('Modifié!', `${entreprise.denominationSociale} a été modifié avec succès.`, 'success');      
        this.router.navigate(['/entreprise']); // Redirection vers la liste
        
  
      } else {
      Swal.fire('Erreur!', 'Veuillez remplir tous les champs obligatoires.', 'error').then;      
      }
    }
    
    onCancel() {
      this.router.navigate(['/entreprise']);  // Retour à la liste des actionnaires
    }

}
