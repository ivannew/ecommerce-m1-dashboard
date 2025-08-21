import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PredictComponent } from './components/predict/predict.component';

// Componentes standalone
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TrainingComponent } from './components/training/training.component';
import { ClusteringComponent } from './components/clustering/clustering.component';
import { PredictionComponent } from './components/prediction/prediction.component';
import { SupervisedAnalysisComponent } from './components/supervised-analysis/supervised-analysis.component';

@NgModule({
  declarations: [
    AppComponent,
    PredictComponent,
    ClusteringComponent,
    PredictionComponent,
    SupervisedAnalysisComponent   // Tradicional
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    DashboardComponent,  // Standalone
    TrainingComponent    // Standalone
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
