import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionnaireCreationComponent } from './actionnaire-creation.component';

describe('ActionnaireCreationComponent', () => {
  let component: ActionnaireCreationComponent;
  let fixture: ComponentFixture<ActionnaireCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActionnaireCreationComponent]
    });
    fixture = TestBed.createComponent(ActionnaireCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
