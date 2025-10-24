import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableResponse } from '../../models/response.model';

@Component({
  selector: 'app-table-response',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table-response.component.html',
  styleUrl: './table-response.component.css'
})
export class TableResponseComponent {
  @Input() data!: TableResponse;
}
