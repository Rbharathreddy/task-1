import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TempleateformsComponent } from './templeateforms.component';

describe('TempleateformsComponent', () => {
  let component: TempleateformsComponent;
  let fixture: ComponentFixture<TempleateformsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TempleateformsComponent]
    });
    fixture = TestBed.createComponent(TempleateformsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
