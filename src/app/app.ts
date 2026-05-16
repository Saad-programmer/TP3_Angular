import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from './contact';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ListeContactsComponent,
    FormulaireContactComponent,
    StatsContactsComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  
  title = 'Gestionnaire de Contacts';
  showStats: boolean = true;
  activeTab: string = 'liste';
  
  constructor(private contactService: ContactService) {}
  
  ngOnInit(): void {
    console.log('✅ Application initialisée');
    console.log('📇 Contacts disponibles :', this.contactService.getAll().length);
  }
  
  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
    console.log(`📇 Nouveau contact ajouté : ${contact.nom} (${contact.email})`);
  }
  
  toggleStats(): void {
    this.showStats = !this.showStats;
  }
  
  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}