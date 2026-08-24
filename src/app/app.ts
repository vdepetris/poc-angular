import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Task { id: number; title: string; completed: boolean; }
const STORAGE_KEY = 'poc-angular.tasks';

@Component({ imports: [FormsModule], selector: 'app-root', styleUrl: './app.css', templateUrl: './app.html' })
export class App {
  protected newTask = '';
  protected readonly tasks = signal<Task[]>(this.loadTasks());
  protected readonly pendingCount = computed(() => this.tasks().filter((task) => !task.completed).length);

  protected addTask(): void {
    const title = this.newTask.trim();
    if (!title) return;
    this.updateTasks([...this.tasks(), { id: Date.now(), title, completed: false }]);
    this.newTask = '';
  }

  protected toggleTask(id: number): void {
    this.updateTasks(this.tasks().map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  protected deleteTask(id: number): void {
    this.updateTasks(this.tasks().filter((task) => task.id !== id));
  }

  private updateTasks(tasks: Task[]): void {
    this.tasks.set(tasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  private loadTasks(): Task[] {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      return savedTasks ? (JSON.parse(savedTasks) as Task[]) : [];
    } catch { return []; }
  }
}
