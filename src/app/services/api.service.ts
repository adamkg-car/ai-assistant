import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';
import { ApiResponse, QueryRequest } from '../models/response.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = '/api/query';

  constructor(private http: HttpClient) {}

  sendQuery(query: string): Observable<ApiResponse> {
    const request: QueryRequest = { query };
    
    return this.http.post<ApiResponse>(this.apiUrl, request).pipe(
      catchError(this.handleError)
    );
  }

  getMockResponse(query: string): Observable<ApiResponse> {
    const lowerQuery = query.toLowerCase();
    let mockResponse: ApiResponse;

    if (lowerQuery.includes('chart') || lowerQuery.includes('graph') || lowerQuery.includes('bar')) {
      mockResponse = {
        type: 'chart',
        data: {
          chartType: 'bar',
          title: 'Sample Bar Chart',
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Monthly Revenue',
            data: [12, 19, 15, 25, 22, 30],
            backgroundColor: 'rgba(102, 126, 234, 0.6)',
            borderColor: 'rgba(102, 126, 234, 1)',
            borderWidth: 2
          }]
        }
      };
    } else if (lowerQuery.includes('line')) {
      mockResponse = {
        type: 'chart',
        data: {
          chartType: 'line',
          title: 'Sample Line Chart',
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'User Growth',
            data: [65, 78, 90, 112],
            backgroundColor: 'rgba(118, 75, 162, 0.2)',
            borderColor: 'rgba(118, 75, 162, 1)',
            borderWidth: 2
          }]
        }
      };
    } else if (lowerQuery.includes('table') || lowerQuery.includes('data')) {
      mockResponse = {
        type: 'table',
        data: {
          headers: ['Name', 'Status', 'Value', 'Date'],
          rows: [
            ['Project Alpha', 'Active', '85%', '2025-10-20'],
            ['Project Beta', 'Completed', '100%', '2025-10-15'],
            ['Project Gamma', 'In Progress', '45%', '2025-10-23'],
            ['Project Delta', 'Pending', '0%', '2025-10-25']
          ]
        }
      };
    } else {
      mockResponse = {
        type: 'text',
        data: {
          content: `I received your query: "${query}"\n\nThis is a sample response from the AI assistant. In a real implementation, this would connect to your backend server and return intelligent responses based on your query.\n\nTry asking for:\n- "Show me a chart" to see a bar chart\n- "Display a line graph" to see a line chart\n- "Show me table data" to see tabular data`
        }
      };
    }

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockResponse);
        observer.complete();
      }, 800);
    });
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Server returned code ${error.status}: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
