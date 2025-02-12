import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirigeantListComponent } from './dirigeant-list.component';

describe('DirigeantListComponent', () => {
  let component: DirigeantListComponent;
  let fixture: ComponentFixture<DirigeantListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DirigeantListComponent]
    });
    fixture = TestBed.createComponent(DirigeantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
