import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilialeModificationComponent } from './filiale-modification.component';

describe('FilialeModificationComponent', () => {
  let component: FilialeModificationComponent;
  let fixture: ComponentFixture<FilialeModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FilialeModificationComponent]
    });
    fixture = TestBed.createComponent(FilialeModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
