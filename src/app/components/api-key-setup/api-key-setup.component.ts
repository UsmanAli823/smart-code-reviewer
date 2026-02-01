import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-api-key-setup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
      <h3 class="font-semibold text-yellow-800 mb-2">Setup API Key</h3>
      <p class="text-sm text-yellow-700 mb-3">Get free key from <a href="https://console.groq.com" target="_blank" class="underline font-medium">Groq Console</a></p>
      <div class="flex gap-2">
        <input 
          type="password"
          [(ngModel)]="key"
          placeholder="Enter API key (gsk_...)"
          class="flex-1 px-3 py-2 border border-yellow-300 rounded text-sm"
        />
        <button 
          (click)="save()"
          class="px-4 py-2 bg-yellow-600 text-white rounded text-sm font-medium hover:bg-yellow-700">
          Save
        </button>
      </div>
    </div>
  `
})
export class ApiKeySetupComponent {
  key = '';

  ngOnInit() {
    const stored = localStorage.getItem('groq_api_key');
    if (stored) this.key = stored;
  }

  save() {
    if (this.key.trim()) {
      localStorage.setItem('groq_api_key', this.key.trim());
      alert('Saved!');
    }
  }
}
