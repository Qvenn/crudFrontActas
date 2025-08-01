import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogEliminarReunionComponent } from './dialog-eliminar-reunion.component';

describe('DialogEliminarReunionComponent', () => {
  let component: DialogEliminarReunionComponent;
  let fixture: ComponentFixture<DialogEliminarReunionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogEliminarReunionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogEliminarReunionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
