import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebsiteDevelopment } from './website-development';

describe('WebsiteDevelopment', () => {
  let component: WebsiteDevelopment;
  let fixture: ComponentFixture<WebsiteDevelopment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WebsiteDevelopment],
    }).compileComponents();

    fixture = TestBed.createComponent(WebsiteDevelopment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
