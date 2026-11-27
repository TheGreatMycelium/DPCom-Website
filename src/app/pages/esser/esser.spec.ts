import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Esser } from './esser';

describe('Esser', () => {
  let component: Esser;
  let fixture: ComponentFixture<Esser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Esser],
    }).compileComponents();

    fixture = TestBed.createComponent(Esser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
