import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { CustomerAnalysisService } from '../../services/customer-analysis.service.ts.service';
import { SupervisedAnalysisResult } from '../../models/customer.model';

@Component({
  selector: 'app-supervised-analysis',
  templateUrl: './supervised-analysis.component.html',
  styleUrls: ['./supervised-analysis.component.css'],
  standalone: true,
  imports: [CommonModule],
  providers: [DecimalPipe]
})
export class SupervisedAnalysisComponent implements OnInit {
  analysisResult: SupervisedAnalysisResult | null = null;
  loading = true;

  constructor(private analysisService: CustomerAnalysisService) { }

  ngOnInit(): void {
    this.loadAnalysis();
  }

  loadAnalysis(): void {
    this.analysisService.getSupervisedAnalysis().subscribe({
      next: (result) => {
        this.analysisResult = result;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading supervised analysis:', error);
        this.loading = false;
      }
    });
  }

  getFeatureKeys(): string[] {
    return this.analysisResult ? Object.keys(this.analysisResult.featureImportance) : [];
  }

  getFeatureImportancePercentage(feature: string): number {
    return this.analysisResult ? 
      Math.round(this.analysisResult.featureImportance[feature] * 100) : 0;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  }
  get predictionRules(): string[] {
  return this.analysisResult?.predictionRules ?? [];
}

}
