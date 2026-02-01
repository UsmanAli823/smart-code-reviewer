import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AiReviewerService } from '../../services/ai-reviewer.service';
import { CodeReviewResult } from '../../models/review-result.model';
import { ReviewIssueComponent } from '../review-issue/review-issue.component';
import { ScoreCardComponent } from '../score-card/score-card.component';
import { ApiKeySetupComponent } from '../api-key-setup/api-key-setup.component';

@Component({
  selector: 'app-code-reviewer',
  standalone: true,
  imports: [CommonModule, FormsModule, ReviewIssueComponent, ScoreCardComponent, ApiKeySetupComponent],
  templateUrl: './code-reviewer.component.html'
})
export class CodeReviewerComponent {
  code = '';
  result = signal<CodeReviewResult | null>(null);
  loading = false;
  error = signal<string | null>(null);

  constructor(private service: AiReviewerService) {}

  async reviewCode() {
    if (!this.code?.trim()) return;

    this.loading = true;
    this.error.set(null);
    
    try {
      const res = await this.service.reviewCode(this.code);
      this.result.set(res);
    } catch (err: any) {
      this.error.set(err.message || 'Failed');
      this.result.set(null);
    } finally {
      this.loading = false;
    }
  }

  clear() {
    this.code = '';
    this.result.set(null);
    this.error.set(null);
  }
}
