import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CodeReviewerComponent } from './components/code-reviewer/code-reviewer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CodeReviewerComponent],
  template: `
    <div class="min-h-screen p-5">
      <app-code-reviewer></app-code-reviewer>
    </div>
  `
})
export class AppComponent {
}
