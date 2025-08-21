import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  Customer, 
  SupervisedAnalysisResult, 
  UnsupervisedAnalysisResult, 
  DashboardData, 
  CustomerProfile, 
  SpendingPrediction 
} from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerAnalysisService {
  private apiUrl = 'https://localhost:7000/api/customeranalysis';

  constructor(private http: HttpClient) { }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${this.apiUrl}/customers`);
  }

  getSupervisedAnalysis(): Observable<SupervisedAnalysisResult> {
    return this.http.get<SupervisedAnalysisResult>(`${this.apiUrl}/supervised-analysis`);
  }

  getUnsupervisedAnalysis(): Observable<UnsupervisedAnalysisResult> {
    return this.http.get<UnsupervisedAnalysisResult>(`${this.apiUrl}/unsupervised-analysis`);
  }

  getDashboardData(): Observable<DashboardData> {
    return this.http.get<DashboardData>(`${this.apiUrl}/dashboard-data`);
  }

  predictSpending(profile: CustomerProfile): Observable<SpendingPrediction> {
    return this.http.post<SpendingPrediction>(`${this.apiUrl}/predict-spending`, profile);
  }
}