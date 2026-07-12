import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryContact } from './library-contact';

describe('LibraryContact', () => {
  let component: LibraryContact;
  let fixture: ComponentFixture<LibraryContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LibraryContact],
    }).compileComponents();

    fixture = TestBed.createComponent(LibraryContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
