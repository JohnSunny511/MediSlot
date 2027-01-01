
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ConsultationManagementComponent } from './consultation-management.component';

describe('ConsultationManagementComponent', () => {
  let component: ConsultationManagementComponent;
  let fixture: ComponentFixture<ConsultationManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultationManagementComponent],
      providers: [provideHttpClient()]
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultationManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
