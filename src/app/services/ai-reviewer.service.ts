import { Injectable } from '@angular/core';
import { CodeReviewResult } from '../models/review-result.model';

@Injectable({
  providedIn: 'root'
})
export class AiReviewerService {
  
  async reviewCode(code: string): Promise<CodeReviewResult> {
    if (!code?.trim()) {
      return this.error('Please provide code to review');
    }

    const key = this.getKey();
    if (!key) {
      throw new Error('API key not configured');
    }

    const prompt = `Review this code and return JSON with: score (0-100), readability (0-100), structure (0-100), maintainability (0-100), issues array, and summary.

Code:
\`\`\`javascript
${code}
\`\`\`

Return only JSON.`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: 'You are a code reviewer. Return JSON only.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 2000
      })
    });

    if (!res.ok) {
      throw new Error('AI service error');
    }

    const data = await res.json();
    const text = data.choices[0]?.message?.content || '';
    
    return this.parse(text);
  }

  private getKey(): string {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('groq_api_key') || '';
    }
    return '';
  }

  private parse(text: string): CodeReviewResult {
    try {
      const cleaned = text.trim().replace(/```json/g, '').replace(/```/g, '');
      const match = cleaned.match(/\{[\s\S]*\}/);
      if (match) {
        const data = JSON.parse(match[0]);
        return {
          score: Math.max(0, Math.min(100, data.score || 75)),
          readability: Math.max(0, Math.min(100, data.readability || 75)),
          structure: Math.max(0, Math.min(100, data.structure || 75)),
          maintainability: Math.max(0, Math.min(100, data.maintainability || 75)),
          issues: Array.isArray(data.issues) ? data.issues : [],
          summary: data.summary || 'Review completed'
        };
      }
    } catch (e) {
      console.error(e);
    }
    return this.error('Failed to parse response');
  }

  private error(msg: string): CodeReviewResult {
    return {
      score: 0,
      readability: 0,
      structure: 0,
      maintainability: 0,
      issues: [{ type: 'error', message: msg }],
      summary: msg
    };
  }
}
