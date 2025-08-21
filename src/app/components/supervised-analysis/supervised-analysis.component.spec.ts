import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupervisedAnalysisComponent } from './supervised-analysis.component';

describe('SupervisedAnalysisComponent', () => {
  let component: SupervisedAnalysisComponent;
  let fixture: ComponentFixture<SupervisedAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SupervisedAnalysisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupervisedAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
