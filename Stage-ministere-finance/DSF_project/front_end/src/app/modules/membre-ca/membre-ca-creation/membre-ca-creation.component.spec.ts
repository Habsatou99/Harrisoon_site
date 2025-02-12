import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreCaCreationComponent } from './membre-ca-creation.component';

describe('MembreCaCreationComponent', () => {
  let component: MembreCaCreationComponent;
  let fixture: ComponentFixture<MembreCaCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MembreCaCreationComponent]
    });
    fixture = TestBed.createComponent(MembreCaCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
