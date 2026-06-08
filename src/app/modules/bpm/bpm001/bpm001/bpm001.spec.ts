import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bpm001 } from './bpm001';

describe('Bpm001', () => {
  let component: Bpm001;
  let fixture: ComponentFixture<Bpm001>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bpm001]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bpm001);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
