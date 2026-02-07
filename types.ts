
export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  description?: string;
}

export interface Task {
  id: string;
  title: string;
  date: string; // ISO string YYYY-MM-DD (Scheduled Date)
  dueDate?: string; // ISO string YYYY-MM-DD (Deadline)
  time: string;
  categoryId: string;
  projectId: string; // Link to project
  completed: boolean;
  priority: 'Low' | 'Medium' | 'High';
}

export interface Habit {
  id: string;
  name: string;
  // Map of YYYY-MM-DD to boolean
  completions: Record<string, boolean>;
  createdAt: string;
  color: string;
}

export interface DayStats {
  date: string;
  totalTasks: number;
  completedTasks: number;
  percentage: number;
  rating: 'productive' | 'average' | 'unproductive' | 'none';
}

export type ViewType = 'Home' | 'Calendar' | 'Tasks' | 'Stats' | 'AI' | 'Categories' | 'Projects' | 'Timer' | 'Habits' | 'Chat';
