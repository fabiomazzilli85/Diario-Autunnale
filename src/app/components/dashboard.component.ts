import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../services/storage.service';
import { Thought } from '../models/thought.model';
import { ThoughtCardComponent } from './thought-card.component';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ThoughtCardComponent],
  template: `
    <div class="min-h-screen pb-12">
      <!-- Header -->
      <header class="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-10 border-b-2 border-autumn-200">
        <div class="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 class="text-4xl md:text-5xl text-autumn-500 flex items-center gap-3">
            🍂 Diario Autunnale
          </h1>
          <button
            (click)="onLogout()"
            class="p-2 text-autumn-600 hover:text-autumn-700 hover:bg-autumn-100 rounded-lg transition-all"
            title="Logout"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 py-8">
        <!-- New Thought Section -->
        <div class="mb-12">
          <h2 class="text-4xl md:text-5xl text-center text-autumn-600 mb-6">
            A cosa stai pensando, {{ userName }}?
          </h2>

          <div class="max-w-3xl mx-auto">
            <div class="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 border-2 border-autumn-200">
              <textarea
                [(ngModel)]="newThoughtText"
                placeholder="Scrivi qui il tuo pensiero..."
                rows="6"
                class="w-full px-4 py-3 text-xl border-2 border-autumn-300 rounded-lg focus:outline-none focus:border-autumn-500 focus:ring-2 focus:ring-autumn-300 bg-white/80 resize-none transition-all"
              ></textarea>

              <div class="mt-4 flex justify-end">
                <button
                  (click)="saveThought()"
                  [disabled]="!newThoughtText.trim()"
                  class="bg-autumn-500 hover:bg-autumn-600 text-white text-xl py-3 px-8 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Salva Pensiero ✨
                </button>
              </div>

              <!-- Success message -->
              <div
                *ngIf="showSuccessMessage"
                class="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center animate-fade-in"
              >
                💚 Pensiero salvato con successo!
              </div>
            </div>
          </div>
        </div>

        <!-- All Thoughts Section -->
        <section class="mb-12">
          <h2 class="text-3xl md:text-4xl text-autumn-700 mb-6 tracking-wider uppercase font-semibold">
            Tutti i Miei Pensieri
          </h2>

          <div *ngIf="allThoughts.length === 0" class="text-center py-12 text-autumn-600 text-2xl">
            Non hai ancora scritto nessun pensiero. Inizia a scrivere! ✍️
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <app-thought-card
              *ngFor="let thought of allThoughts"
              [thought]="thought"
              (exportPdf)="exportToPdf($event)"
              (shareWhatsApp)="shareOnWhatsApp($event)"
              (toggleFavorite)="toggleFavorite($event)"
              (delete)="deleteThought($event)"
            ></app-thought-card>
          </div>
        </section>

        <!-- Favorites Section -->
        <section>
          <h2 class="text-3xl md:text-4xl text-autumn-700 mb-6 tracking-wider uppercase font-semibold">
            ⭐ Preferiti
          </h2>

          <div *ngIf="favoriteThoughts.length === 0" class="text-center py-12 text-autumn-600 text-2xl">
            Non hai ancora salvato pensieri tra i preferiti
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <app-thought-card
              *ngFor="let thought of favoriteThoughts"
              [thought]="thought"
              (exportPdf)="exportToPdf($event)"
              (shareWhatsApp)="shareOnWhatsApp($event)"
              (toggleFavorite)="toggleFavorite($event)"
              (delete)="deleteThought($event)"
            ></app-thought-card>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fade-in 0.4s ease-out;
    }
  `]
})
export class DashboardComponent implements OnInit {
  userName: string = '';
  newThoughtText: string = '';
  allThoughts: Thought[] = [];
  favoriteThoughts: Thought[] = [];
  showSuccessMessage = false;

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userName = this.storageService.getUserName() || 'Amico';
    this.loadThoughts();
  }

  loadThoughts(): void {
    const thoughts = this.storageService.getThoughts();
    this.allThoughts = thoughts;
    this.favoriteThoughts = thoughts.filter(t => t.isFavorite);
  }

  saveThought(): void {
    if (this.newThoughtText.trim()) {
      const newThought: Thought = {
        id: this.generateId(),
        text: this.newThoughtText.trim(),
        date: new Date().toISOString(),
        isFavorite: false
      };

      this.storageService.addThought(newThought);
      this.newThoughtText = '';
      this.loadThoughts();

      // Show success message
      this.showSuccessMessage = true;
      setTimeout(() => {
        this.showSuccessMessage = false;
      }, 3000);
    }
  }

  exportToPdf(thought: Thought): void {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - (margin * 2);

    // Title
    doc.setFontSize(22);
    doc.setTextColor(139, 69, 19); // autumn-500
    doc.text('Diario Autunnale', margin, 20);

    // Date
    doc.setFontSize(12);
    doc.setTextColor(107, 114, 128);
    const date = new Date(thought.date);
    const dateStr = date.toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    doc.text(dateStr, margin, 30);

    // Thought text
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    const splitText = doc.splitTextToSize(thought.text, maxWidth);
    doc.text(splitText, margin, 45);

    // Save
    const fileName = `pensiero_${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}.pdf`;
    doc.save(fileName);
  }

  shareOnWhatsApp(thought: Thought): void {
    const date = new Date(thought.date);
    const dateStr = date.toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const message = `${dateStr}\n\n${thought.text}\n\n🍂 Dal mio Diario Autunnale`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  }

  toggleFavorite(id: string): void {
    this.storageService.toggleFavorite(id);
    this.loadThoughts();
  }

  deleteThought(id: string): void {
    this.storageService.deleteThought(id);
    this.loadThoughts();
  }

  onLogout(): void {
    const confirmed = confirm('Vuoi davvero uscire? I tuoi pensieri saranno conservati.');
    if (confirmed) {
      this.storageService.removeUserName();
      this.router.navigate(['/welcome']);
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
