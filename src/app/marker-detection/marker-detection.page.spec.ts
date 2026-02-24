import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { MarkerDetectionPage } from './marker-detection.page';

describe('MarkerDetectionPage', () => {
  let component: MarkerDetectionPage;
  let fixture: ComponentFixture<MarkerDetectionPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MarkerDetectionPage],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(MarkerDetectionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
