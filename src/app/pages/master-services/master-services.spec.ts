import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterServices } from './master-services';

describe('MasterServices', () => {
  let component: MasterServices;
  let fixture: ComponentFixture<MasterServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MasterServices],
    }).compileComponents();

    fixture = TestBed.createComponent(MasterServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
