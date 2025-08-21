import { Component, OnInit } from '@angular/core';
import { CustomerAnalysisService } from '../../services/customer-analysis.service.ts.service';
import { UnsupervisedAnalysisResult,Cluster  } from '../../models/customer.model';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-clustering',
  templateUrl: './clustering.component.html',
  styleUrls: ['./clustering.component.css'],
   standalone: true,
  imports: [CommonModule], // ✅ Importante
})
export class ClusteringComponent implements OnInit {
  clusteringResult: UnsupervisedAnalysisResult | null = null;
  loading = true;
 
  constructor(private analysisService: CustomerAnalysisService) { }

  ngOnInit(): void {
    this.loadClustering();
  }

  loadClustering(): void {
    this.analysisService.getUnsupervisedAnalysis().subscribe({
      next: (result) => {
        this.clusteringResult = result;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading clustering:', error);
        this.loading = false;
      }
    });
  }

  getClusterColor(index: number): string {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];
    return colors[index % colors.length];
  }
   getTotalCustomers(): number {
    if (!this.clusteringResult) return 0;
    return this.clusteringResult.clusters
      .reduce((sum: number, cluster: Cluster) => sum + cluster.customers.length, 0);
  }
}