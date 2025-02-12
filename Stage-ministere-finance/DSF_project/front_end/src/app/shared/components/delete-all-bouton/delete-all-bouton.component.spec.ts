import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteAllBoutonComponent } from './delete-all-bouton.component';

describe('DeleteAllBoutonComponent', () => {
  let component: DeleteAllBoutonComponent;
  let fixture: ComponentFixture<DeleteAllBoutonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteAllBoutonComponent]
    });
    fixture = TestBed.createComponent(DeleteAllBoutonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
