// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.scss'
// })
// export class App {
//   protected readonly title = signal('task-manager');
// }
import { Component, signal } from '@angular/core';
import { TaskTracker, TaskPriority, wrapInResponse } from './exercise';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports:[RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('task-manager');
  // 1. Define the personalized greeting property
  userName: string = 'Developer'; 
  greetingMessage: string = `Welcome back, ${this.userName}! Your Task Manager environment is fully operational.`;
  
  ngOnInit(): void {
    console.log(this.greetingMessage);
    console.log('--- Running TypeScript Exercises ---');

    // Instantiating our tracker class from Exercise 4
    const tracker = new TaskTracker();

    // Adding a task item conforming to our Exercise 1 Interface and Exercise 2 Enum
    tracker.addTask({
      id: 1,
      title: 'Complete Angular Scaffolding Task',
      isCompleted: false,
      priority: TaskPriority.High
    });

    // Logging the filtered results from Exercise 5
    console.log('Pending Tasks:', tracker.getPendingTasks());

    // Testing our Exercise 3 Generic Function
    const rawData = { configVersion: '1.0.0' };
    const simulatedApiResponse = wrapInResponse(rawData);
    console.log('Generic API Wrapper Result:', simulatedApiResponse);
  }
}