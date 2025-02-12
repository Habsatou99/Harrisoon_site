import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreCaListComponent } from './membre-ca-list.component';

describe('MembreCaListComponent', () => {
  let component: MembreCaListComponent;
  let fixture: ComponentFixture<MembreCaListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MembreCaListComponent]
    });
    fixture = TestBed.createComponent(MembreCaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
