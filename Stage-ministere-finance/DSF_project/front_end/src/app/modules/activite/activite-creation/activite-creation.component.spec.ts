import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiviteCreationComponent } from './activite-creation.component';

describe('ActiviteCreationComponent', () => {
  let component: ActiviteCreationComponent;
  let fixture: ComponentFixture<ActiviteCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActiviteCreationComponent]
    });
    fixture = TestBed.createComponent(ActiviteCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
