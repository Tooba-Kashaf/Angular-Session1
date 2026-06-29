// EXERCISE 1: The Interface
// Defines a rigid structural contract for what a Task object must look like.
export interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
  priority: TaskPriority; // Reusing our Enum here
}

export interface WritingTask extends Task {
  wordCount: number;
  deadline: Date;
}

export interface CodingTask extends Task {
  programmingLanguage: string;
  estimatedTime: number; // in hours
}

export interface DesignTask extends Task {
  designTool: string;
  complexityLevel: 'Low' | 'Medium' | 'High';
}

export interface ReadingTask extends Task {
  pages: number;
  genre: string;
}


// EXERCISE 2: The Enum
// Defines a clear set of named constants for priority levels.
export enum TaskPriority {
  Low = 'LOW',
  Medium = 'MEDIUM',
  High = 'HIGH'
}

// EXERCISE 3: The Generic Function
// A reusable utility function that wraps any data type into an API response shape.
export function wrapInResponse<T>(data: T): { status: number; payload: T } {
  return {
    status: 200,
    payload: data
  };
}

// EXERCISE 4: Class implementation using the interface
// A tracker class that manages our list of tasks securely.
export class TaskTracker {
  private tasks: Task[] = [];

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  // EXERCISE 5: Array Methods & Arrow Functions
  // Uses .filter() and an arrow function to instantly grab incomplete items.
  getPendingTasks(): Task[] {
    return this.tasks.filter(task => !task.isCompleted);
  }
}