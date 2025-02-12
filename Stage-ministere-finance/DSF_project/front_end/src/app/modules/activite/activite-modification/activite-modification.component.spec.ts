import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiviteModificationComponent } from './activite-modification.component';

describe('ActiviteModificationComponent', () => {
  let component: ActiviteModificationComponent;
  let fixture: ComponentFixture<ActiviteModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActiviteModificationComponent]
    });
    fixture = TestBed.createComponent(ActiviteModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
