import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrepriseModificationComponent } from './entreprise-modification.component';

describe('EntrepriseModificationComponent', () => {
  let component: EntrepriseModificationComponent;
  let fixture: ComponentFixture<EntrepriseModificationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EntrepriseModificationComponent]
    });
    fixture = TestBed.createComponent(EntrepriseModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
