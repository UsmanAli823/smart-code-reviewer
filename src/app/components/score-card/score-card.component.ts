import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeReviewResult } from '../../models/review-result.model';

@Component({
  selector: 'app-score-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './score-card.component.html'
})
export class ScoreCardComponent {
  result = input.required<CodeReviewResult>();

  getScoreColor(score: number) {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  }

  getScoreLabel(score: number) {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Work';
  }
}
