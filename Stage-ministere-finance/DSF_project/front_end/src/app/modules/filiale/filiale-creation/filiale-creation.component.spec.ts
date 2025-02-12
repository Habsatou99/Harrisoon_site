import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilialeCreationComponent } from './filiale-creation.component';

describe('FilialeCreationComponent', () => {
  let component: FilialeCreationComponent;
  let fixture: ComponentFixture<FilialeCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FilialeCreationComponent]
    });
    fixture = TestBed.createComponent(FilialeCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
