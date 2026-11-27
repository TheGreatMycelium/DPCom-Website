import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ssi } from './ssi';

describe('Ssi', () => {
  let component: Ssi;
  let fixture: ComponentFixture<Ssi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ssi],
    }).compileComponents();

    fixture = TestBed.createComponent(Ssi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
