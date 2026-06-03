import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InformacionULSPage } from './informacion-uls.page';

describe('InformacionULSPage', () => {
  let component: InformacionULSPage;
  let fixture: ComponentFixture<InformacionULSPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InformacionULSPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
