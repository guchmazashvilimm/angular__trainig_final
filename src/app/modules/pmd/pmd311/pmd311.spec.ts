import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pmd311 } from './pmd311';

describe('Pmd311', () => {
  let component: Pmd311;
  let fixture: ComponentFixture<Pmd311>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pmd311]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pmd311);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
