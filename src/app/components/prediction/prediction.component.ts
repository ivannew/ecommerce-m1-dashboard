import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prediction',
  templateUrl: './prediction.component.html',
  styleUrls: ['./prediction.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class PredictionComponent {
  customerProfile = {
    age: 30,
    purchaseFrequency: 10,
    monthsAsCustomer: 12
  };

  prediction: any = null;
  loading = false;

  predictSpending() {
    // lógica de predicción simulada
    this.loading = true;
    setTimeout(() => {
      this.prediction = {
        predictedSpending: 12000,
        confidence: 0.85,
        segment: 'VIP',
        recommendations: ['Promoción de productos premium', 'Invitación a eventos exclusivos']
      };
      this.loading = false;
    }, 1000);
  }

  setExample(age: number, frequency: number, months: number) {
    this.customerProfile.age = age;
    this.customerProfile.purchaseFrequency = frequency;
    this.customerProfile.monthsAsCustomer = months;
    this.predictSpending();
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);
  }

  getSegmentColor(segment: string): string {
    switch(segment) {
      case 'VIP': return '#FFD700';
      case 'Frecuente': return '#00BFFF';
      case 'Ocasional': return '#90EE90';
      default: return '#ccc';
    }
  }
}
