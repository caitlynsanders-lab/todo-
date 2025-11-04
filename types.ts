
export enum Priority {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export enum Status {
  NotStarted = 'Not Started',
  InProgress = 'In Progress',
  Completed = 'Completed',
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD format
  priority: Priority;
  status: Status;
}
