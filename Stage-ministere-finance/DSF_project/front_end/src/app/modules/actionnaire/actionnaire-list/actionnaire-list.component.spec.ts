import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionnaireListComponent } from './actionnaire-list.component';

describe('ActionnaireListComponent', () => {
  let component: ActionnaireListComponent;
  let fixture: ComponentFixture<ActionnaireListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActionnaireListComponent]
    });
    fixture = TestBed.createComponent(ActionnaireListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
