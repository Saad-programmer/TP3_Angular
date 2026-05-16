import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html',
  styleUrls: ['./formulaire-contact.css']
})
export class FormulaireContactComponent {
  
  @Output() contactAjoute = new EventEmitter<Contact>();
  
  // Modèle du formulaire
  nouveauContact: Contact = {
    nom: '',
    email: '',
    actif: true,
    score: 10,
    role: 'user'
  };
  
  roles = ['admin', 'user', 'guest'];
  
  // Validation
  get estValide(): boolean {
    return this.nouveauContact.nom.trim() !== '' &&
           this.nouveauContact.email.trim() !== '' &&
           this.nouveauContact.email.includes('@') &&
           this.nouveauContact.score >= 0 &&
           this.nouveauContact.score <= 20;
  }
  
  onSubmit(): void {
    if (this.estValide) {
      this.contactAjoute.emit({ ...this.nouveauContact });
      this.resetForm();
    }
  }
  
  resetForm(): void {
    this.nouveauContact = {
      nom: '',
      email: '',
      actif: true,
      score: 10,
      role: 'user'
    };
  }
}