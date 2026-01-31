export type TaskStatus = "backlog" | "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";
export type CommentAuthor = "surfside" | "coral";

export interface Comment {
  id: string;
  text: string;
  author: CommentAuthor;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface TasksData {
  tasks: Task[];
}

export const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: "backlog", title: "Backlog" },
  { id: "todo", title: "Todo" },
  { id: "in_progress", title: "In Progress" },
  { id: "done", title: "Done" },
];
