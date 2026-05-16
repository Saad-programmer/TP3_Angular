import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../contact';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol';
import { HighlightDirective } from '../highlight';
import { InitialesPipe } from '../initiales-pipe';
import { MentionPipe } from '../mention-pipe';

@Component({
  selector: 'app-liste-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule, SurvolDirective, HighlightDirective, InitialesPipe, MentionPipe],
  templateUrl: './liste-contacts.html',
  styleUrls: ['./liste-contacts.css']
})
export class ListeContactsComponent implements OnInit {
  
  contacts: Contact[] = [];
  filterActif: boolean | null = null;
  searchTerm: string = '';
  
  get contactsFiltres(): Contact[] {
    let result = this.contacts;
    
    // Filtre par statut actif/inactif
    if (this.filterActif !== null) {
      result = result.filter(c => c.actif === this.filterActif);
    }
    
    // Filtre par recherche
    if (this.searchTerm.trim() !== '') {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(c => 
        c.nom.toLowerCase().includes(term) || 
        c.email.toLowerCase().includes(term)
      );
    }
    
    return result;
  }
  
  get stats(): { total: number; actifs: number; inactifs: number } {
    return {
      total: this.contacts.length,
      actifs: this.contacts.filter(c => c.actif).length,
      inactifs: this.contacts.filter(c => !c.actif).length
    };
  }
  
  constructor(private contactService: ContactService) {}
  
  ngOnInit(): void {
    this.chargerContacts();
  }
  
  chargerContacts(): void {
    this.contacts = this.contactService.getAll();
  }
  
  supprimer(email: string): void {
    if (confirm('Voulez-vous vraiment supprimer ce contact ?')) {
      this.contactService.supprimer(email);
      this.chargerContacts();
    }
  }
  
  toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.chargerContacts();
  }
  
  // Pour le suivi dans @for
  trackByEmail(index: number, contact: Contact): string {
    return contact.email;
  }
}