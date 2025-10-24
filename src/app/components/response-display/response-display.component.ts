import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiResponse, TextResponse, TableResponse, ChartResponse } from '../../models/response.model';
import { TextResponseComponent } from '../text-response/text-response.component';
import { TableResponseComponent } from '../table-response/table-response.component';
import { ChartResponseComponent } from '../chart-response/chart-response.component';

@Component({
  selector: 'app-response-display',
  standalone: true,
  imports: [
    CommonModule,
    TextResponseComponent,
    TableResponseComponent,
    ChartResponseComponent
  ],
  templateUrl: './response-display.component.html',
  styleUrl: './response-display.component.css'
})
export class ResponseDisplayComponent {
  @Input() response!: ApiResponse | null;

  get textData(): TextResponse | null {
    return this.response?.type === 'text' ? this.response.data as TextResponse : null;
  }

  get tableData(): TableResponse | null {
    return this.response?.type === 'table' ? this.response.data as TableResponse : null;
  }

  get chartData(): ChartResponse | null {
    return this.response?.type === 'chart' ? this.response.data as ChartResponse : null;
  }
}
