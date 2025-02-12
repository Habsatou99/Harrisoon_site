import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreCaModificationComponent } from './membre-ca-modification.component';

describe('MembreCaModificationComponent', () => {
  let component: MembreCaModificationComponent;
  let fixture: ComponentFixture<MembreCaModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MembreCaModificationComponent]
    });
    fixture = TestBed.createComponent(MembreCaModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
