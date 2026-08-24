import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('should render an empty task list', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No hay tareas todavía.');
  });

  it('should add and save a task', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance as unknown as { newTask: string; addTask: () => void };
    app.newTask = 'Comprar leche';
    app.addTask();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Comprar leche');
    expect(localStorage.getItem('poc-angular.tasks')).toContain('Comprar leche');
  });
});
