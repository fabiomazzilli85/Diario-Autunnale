import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center px-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h1 class="text-6xl md:text-7xl text-autumn-500 mb-4 animate-fade-in">
            🍂 Diario Autunnale
          </h1>
          <p class="text-2xl text-autumn-600">
            Un luogo per i tuoi pensieri
          </p>
        </div>

        <div class="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-autumn-200">
          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label for="name" class="block text-2xl text-autumn-700 mb-3">
                Come ti chiami?
              </label>
              <input
                type="text"
                id="name"
                [(ngModel)]="userName"
                name="userName"
                placeholder="Scrivi il tuo nome..."
                class="w-full px-4 py-3 text-xl border-2 border-autumn-300 rounded-lg focus:outline-none focus:border-autumn-500 focus:ring-2 focus:ring-autumn-300 bg-white/80 transition-all"
                required
              />
            </div>

            <button
              type="submit"
              [disabled]="!userName.trim()"
              class="w-full bg-autumn-500 hover:bg-autumn-600 text-white text-2xl py-3 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Prosegui →
            </button>
          </form>
        </div>

        <div class="text-center mt-6 text-autumn-600 text-lg">
          <p>Inizia a scrivere le tue riflessioni</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fade-in 0.6s ease-out;
    }
  `]
})
export class WelcomeComponent {
  userName: string = '';

  constructor(
    private storageService: StorageService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.userName.trim()) {
      this.storageService.setUserName(this.userName.trim());
      this.router.navigate(['/thoughts']);
    }
  }
}
