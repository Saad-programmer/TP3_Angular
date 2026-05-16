import { Component, OnInit, OnChanges, Input, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../contact';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-stats-contacts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-contacts.html',
  styleUrls: ['./stats-contacts.css']
})
export class StatsContactsComponent implements OnInit, OnChanges {
  
  @Input() contacts: Contact[] = [];
  
  totalContacts: number = 0;
  totalActifs: number = 0;
  totalInactifs: number = 0;
  scoreMoyen: number = 0;
  scoreMin: number = 0;
  scoreMax: number = 0;
  
  repartitionRoles: { role: string; count: number; percentage: number }[] = [];
  
  constructor(private contactService: ContactService) {}
  
  ngOnInit(): void {
    this.chargerStatistiques();
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts']) {
      this.calculerStatsDepuisInput();
    }
  }
  
  chargerStatistiques(): void {
    if (this.contacts.length > 0) {
      this.calculerStatsDepuisInput();
    } else {
      this.totalContacts = this.contactService.getAll().length;
      this.totalActifs = this.contactService.getActifs().length;
      this.totalInactifs = this.totalContacts - this.totalActifs;
      this.scoreMoyen = this.contactService.getScoreMoyen();
      this.scoreMin = this.contactService.getScoreMin();
      this.scoreMax = this.contactService.getScoreMax();
      this.calculerRepartitionRoles(this.contactService.getAll());
    }
  }
  
  calculerStatsDepuisInput(): void {
    this.totalContacts = this.contacts.length;
    this.totalActifs = this.contacts.filter(c => c.actif).length;
    this.totalInactifs = this.totalContacts - this.totalActifs;
    
    if (this.totalContacts > 0) {
      const totalScore = this.contacts.reduce((sum, c) => sum + c.score, 0);
      this.scoreMoyen = Math.round(totalScore / this.totalContacts);
      this.scoreMin = Math.min(...this.contacts.map(c => c.score));
      this.scoreMax = Math.max(...this.contacts.map(c => c.score));
    } else {
      this.scoreMoyen = 0;
      this.scoreMin = 0;
      this.scoreMax = 0;
    }
    
    this.calculerRepartitionRoles(this.contacts);
  }
  
  calculerRepartitionRoles(contacts: Contact[]): void {
    const roles = ['admin', 'user', 'guest'];
    this.repartitionRoles = roles.map(role => {
      const count = contacts.filter(c => c.role === role).length;
      const percentage = this.totalContacts > 0 ? Math.round((count / this.totalContacts) * 100) : 0;
      return { role, count, percentage };
    });
  }
  
  get tauxActivite(): number {
    if (this.totalContacts === 0) return 0;
    return Math.round((this.totalActifs / this.totalContacts) * 100);
  }
  
  get tauxInactivite(): number {
    return 100 - this.tauxActivite;
  }
  
  get couleurBarre(): string {
    if (this.tauxActivite >= 70) return '#4CAF50';   // Vert
    if (this.tauxActivite >= 40) return '#FF9800';   // Orange
    if (this.tauxActivite >= 20) return '#F44336';   // Rouge
    return '#9E9E9E';                                 // Gris
  }
  
  get couleurScore(): string {
    if (this.scoreMoyen >= 16) return '#4CAF50';
    if (this.scoreMoyen >= 12) return '#FF9800';
    if (this.scoreMoyen >= 10) return '#FFC107';
    return '#F44336';
  }
  
  get mentionMoyenne(): string {
    if (this.scoreMoyen >= 18) return '🏆 Félicitations';
    if (this.scoreMoyen >= 16) return '⭐ Très Bien';
    if (this.scoreMoyen >= 14) return '✅ Bien';
    if (this.scoreMoyen >= 10) return '📗 Passable';
    return '❌ Ajourné';
  }
}