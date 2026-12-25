import {ComponentFixture, TestBed} from '@angular/core/testing';
import {WritableSignal} from '@angular/core';
import {App} from './app';

function plateImages(fixture: ComponentFixture<App>): Element[] {
  return Array.from(fixture.nativeElement.querySelectorAll('img[src^="/plates/"]'));
}

describe('App', () => {
  beforeEach(async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: () => ({matches: false, addEventListener: () => undefined, removeEventListener: () => undefined}),
    });
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('mounts only the opening plates before the film plays', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(plateImages(fixture).length).toBe(3);
  });

  it('shows a blurred placeholder for every plate before its image loads', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('img[src^="data:image/webp"]').length).toBe(16);
  });

  it('mounts the following plates as the playhead advances', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance as unknown as {scrollProgress: WritableSignal<number>};
    app.scrollProgress.set(0.2);
    fixture.detectChanges();
    expect(plateImages(fixture).length).toBe(7);
  });
});
