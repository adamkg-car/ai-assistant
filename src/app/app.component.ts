import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QueryInputComponent } from './components/query-input/query-input.component';
import { ResponseDisplayComponent } from './components/response-display/response-display.component';
import { ApiService } from './services/api.service';
import { ApiResponse, ConversationItem } from './models/response.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, QueryInputComponent, ResponseDisplayComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  @ViewChild(QueryInputComponent) queryInput!: QueryInputComponent;
  
  title = 'AI Chat Assistant Portal';
  currentResponse: ApiResponse | null = null;
  conversationHistory: ConversationItem[] = [];
  errorMessage: string | null = null;

  constructor(private apiService: ApiService) {}

  onQuerySubmitted(query: string): void {
    this.errorMessage = null;
    this.queryInput.setLoading(true);

    this.apiService.getMockResponse(query).subscribe({
      next: (response) => {
        this.currentResponse = response;
        this.conversationHistory.push({
          query,
          response,
          timestamp: new Date()
        });
        this.queryInput.setLoading(false);
        this.queryInput.clear();
      },
      error: (error) => {
        this.errorMessage = error.message || 'An error occurred while processing your request.';
        this.queryInput.setLoading(false);
        console.error('API Error:', error);
      }
    });
  }
}
