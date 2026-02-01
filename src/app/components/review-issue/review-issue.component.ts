import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReviewIssue } from '../../models/review-result.model';

@Component({
  selector: 'app-review-issue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review-issue.component.html'
})
export class ReviewIssueComponent {
  issue = input.required<ReviewIssue>();
}
