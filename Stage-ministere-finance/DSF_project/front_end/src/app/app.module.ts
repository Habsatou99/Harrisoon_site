import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavComponent } from './nav/nav.component';
import { ActionnaireModule } from './modules/actionnaire/actionnaire.module';
import { DirigeantModule } from './modules/dirigeant/dirigeant.module';
import { FilialeModule } from './modules/filiale/filiale.module';
import { MembreCAModule } from './modules/membre-ca/membre-ca.module';
import { EntrepriseModule } from './modules/entreprise/entreprise.module';
import { PagesModule } from './pages/pages.module';
import { ActiviteModule } from './modules/activite/activite.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';


@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ActionnaireModule,
    DirigeantModule,
    FilialeModule,
    MembreCAModule,
    EntrepriseModule,
    ActiviteModule,
    PagesModule,
    BrowserAnimationsModule,
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
