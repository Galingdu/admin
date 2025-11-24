import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftHeaderButton } from './left-header-button';

describe('LeftHeaderButton', () => {
  let component: LeftHeaderButton;
  let fixture: ComponentFixture<LeftHeaderButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeftHeaderButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeftHeaderButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
