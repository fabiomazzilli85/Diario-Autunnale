import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Thought } from '../models/thought.model';

@Component({
  selector: 'app-thought-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white/70 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-autumn-200 transform hover:-translate-y-1 animate-slide-up">
      <!-- Date -->
      <div class="text-sm text-autumn-600 mb-3">
        {{ formatDate(thought.date) }}
      </div>

      <!-- Thought text -->
      <div class="text-lg text-autumn-700 mb-4 min-h-[80px]">
        <p [class.line-clamp-4]="!isExpanded">{{ thought.text }}</p>
        <button
          *ngIf="thought.text.length > 200 && !isExpanded"
          (click)="isExpanded = true"
          class="text-autumn-500 hover:text-autumn-600 text-sm mt-2 underline"
        >
          Leggi tutto
        </button>
        <button
          *ngIf="isExpanded"
          (click)="isExpanded = false"
          class="text-autumn-500 hover:text-autumn-600 text-sm mt-2 underline"
        >
          Riduci
        </button>
      </div>

      <!-- Action buttons -->
      <div class="flex items-center justify-end gap-3 pt-3 border-t border-autumn-200">
        <!-- PDF Export -->
        <button
          (click)="onExportPdf()"
          class="p-2 text-autumn-600 hover:text-autumn-500 hover:bg-autumn-100 rounded-lg transition-all"
          title="Esporta in PDF"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>

        <!-- WhatsApp Share -->
        <button
          (click)="onShareWhatsApp()"
          class="p-2 text-autumn-600 hover:text-autumn-500 hover:bg-autumn-100 rounded-lg transition-all"
          title="Condividi su WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </button>

        <!-- Favorite toggle -->
        <button
          (click)="onToggleFavorite()"
          class="p-2 hover:bg-autumn-100 rounded-lg transition-all"
          [class.text-red-500]="thought.isFavorite"
          [class.text-autumn-400]="!thought.isFavorite"
          title="Aggiungi ai preferiti"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" [attr.fill]="thought.isFavorite ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <!-- Delete -->
        <button
          (click)="onDelete()"
          class="p-2 text-autumn-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
          title="Elimina"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .line-clamp-4 {
      display: -webkit-box;
      -webkit-line-clamp: 4;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    @keyframes slide-up {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-slide-up {
      animation: slide-up 0.4s ease-out;
    }
  `]
})
export class ThoughtCardComponent {
  @Input() thought!: Thought;
  @Output() exportPdf = new EventEmitter<Thought>();
  @Output() shareWhatsApp = new EventEmitter<Thought>();
  @Output() toggleFavorite = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  isExpanded = false;

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('it-IT', options);
  }

  onExportPdf(): void {
    this.exportPdf.emit(this.thought);
  }

  onShareWhatsApp(): void {
    this.shareWhatsApp.emit(this.thought);
  }

  onToggleFavorite(): void {
    this.toggleFavorite.emit(this.thought.id);
  }

  onDelete(): void {
    if (confirm('Sei sicuro di voler eliminare questa riflessione?')) {
      this.delete.emit(this.thought.id);
    }
  }
}
