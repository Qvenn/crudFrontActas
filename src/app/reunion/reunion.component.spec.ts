import { ComponentFixture, TestBed } from '@angular/core/testing';

import { reunionComponent } from './reunion.component';

describe('reunionComponent', () => {
  let component: reunionComponent;
  let fixture: ComponentFixture<reunionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [reunionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(reunionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
