import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightHeaderButton } from './right-header-button';

describe('RightHeaderButton', () => {
  let component: RightHeaderButton;
  let fixture: ComponentFixture<RightHeaderButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RightHeaderButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RightHeaderButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
