import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Krnicp } from './krnicp';

describe('Krnicp', () => {
  let component: Krnicp;
  let fixture: ComponentFixture<Krnicp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Krnicp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Krnicp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
