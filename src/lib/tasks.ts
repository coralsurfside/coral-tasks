import { promises as fs } from "fs";
import path from "path";
import { Task, TasksData, Comment, CommentAuthor } from "@/types/task";

const DATA_FILE = path.join(process.cwd(), "tasks.json");

export async function readTasks(): Promise<Task[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    const parsed: TasksData = JSON.parse(data);
    return parsed.tasks;
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
}

export async function writeTasks(tasks: Task[]): Promise<void> {
  const data: TasksData = { tasks };
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getTaskById(id: string): Promise<Task | undefined> {
  const tasks = await readTasks();
  return tasks.find((task) => task.id === id);
}

export async function createTask(
  task: Omit<Task, "id" | "createdAt" | "updatedAt">
): Promise<Task> {
  const tasks = await readTasks();
  const now = new Date().toISOString();
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(newTask);
  await writeTasks(tasks);
  return newTask;
}

export async function updateTask(
  id: string,
  updates: Partial<Omit<Task, "id" | "createdAt">>
): Promise<Task | null> {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await writeTasks(tasks);
  return tasks[index];
}

export async function deleteTask(id: string): Promise<boolean> {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  await writeTasks(tasks);
  return true;
}

export async function addCommentToTask(
  taskId: string,
  comment: { text: string; author: CommentAuthor }
): Promise<Task | null> {
  const tasks = await readTasks();
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index === -1) return null;

  const newComment: Comment = {
    id: crypto.randomUUID(),
    text: comment.text,
    author: comment.author,
    createdAt: new Date().toISOString(),
  };

  // Ensure comments array exists
  if (!tasks[index].comments) {
    tasks[index].comments = [];
  }

  tasks[index].comments.push(newComment);
  tasks[index].updatedAt = new Date().toISOString();
  await writeTasks(tasks);
  return tasks[index];
}
