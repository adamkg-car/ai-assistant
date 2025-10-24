import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TextResponse } from '../../models/response.model';

@Component({
  selector: 'app-text-response',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-response.component.html',
  styleUrl: './text-response.component.css'
})
export class TextResponseComponent {
  @Input() data!: TextResponse;
}
