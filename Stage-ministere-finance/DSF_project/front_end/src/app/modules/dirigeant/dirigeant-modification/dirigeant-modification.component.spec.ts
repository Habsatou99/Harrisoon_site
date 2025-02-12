import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirigeantModificationComponent } from './dirigeant-modification.component';

describe('DirigeantModificationComponent', () => {
  let component: DirigeantModificationComponent;
  let fixture: ComponentFixture<DirigeantModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DirigeantModificationComponent]
    });
    fixture = TestBed.createComponent(DirigeantModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
