import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-query-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './query-input.component.html',
  styleUrl: './query-input.component.css'
})
export class QueryInputComponent {
  @Output() querySubmitted = new EventEmitter<string>();
  
  query: string = '';
  isLoading: boolean = false;

  onSubmit(): void {
    if (this.query.trim()) {
      this.querySubmitted.emit(this.query.trim());
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSubmit();
    }
  }

  setLoading(loading: boolean): void {
    this.isLoading = loading;
  }

  clear(): void {
    this.query = '';
  }
}
