import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionnaireModificationComponent } from './actionnaire-modification.component';

describe('ActionnaireModificationComponent', () => {
  let component: ActionnaireModificationComponent;
  let fixture: ComponentFixture<ActionnaireModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActionnaireModificationComponent]
    });
    fixture = TestBed.createComponent(ActionnaireModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
