import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TutorialDetallePage } from './tutorial-detalle.page';

describe('TutorialDetallePage', () => {
  let component: TutorialDetallePage;
  let fixture: ComponentFixture<TutorialDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TutorialDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
