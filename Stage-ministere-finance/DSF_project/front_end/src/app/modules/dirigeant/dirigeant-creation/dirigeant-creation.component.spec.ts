import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirigeantCreationComponent } from './dirigeant-creation.component';

describe('DirigeantCreationComponent', () => {
  let component: DirigeantCreationComponent;
  let fixture: ComponentFixture<DirigeantCreationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DirigeantCreationComponent]
    });
    fixture = TestBed.createComponent(DirigeantCreationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
