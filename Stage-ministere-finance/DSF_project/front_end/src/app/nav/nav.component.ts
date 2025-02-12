import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent {
  
  entrepriseMenuItems = [
    { label: 'Actionnaire', icon: 'far fa-circle nav-icon', route: '/entreprise/actionnaire' },
    { label: 'Dirigeant', icon: 'far fa-circle nav-icon', route: 'entreprise/dirigeant' },
    { label: 'Filiale', icon: 'far fa-circle nav-icon', route: '/entreprise/filiale' },
    { label: 'Membre du conseil', icon: 'far fa-circle nav-icon', route: '/entreprise/membre_conseil' },
  ];

}
