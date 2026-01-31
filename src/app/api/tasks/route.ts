import { NextRequest, NextResponse } from "next/server";
import { readTasks, createTask } from "@/lib/tasks";
import { TaskStatus, TaskPriority } from "@/types/task";

export async function GET() {
  try {
    const tasks = await readTasks();
    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { title, description, status, priority } = body;

    if (!title || typeof title !== "string") {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const validStatuses: TaskStatus[] = ["backlog", "todo", "in_progress", "done"];
    const validPriorities: TaskPriority[] = ["low", "medium", "high"];

    const taskStatus: TaskStatus = validStatuses.includes(status) ? status : "backlog";
    const taskPriority: TaskPriority = validPriorities.includes(priority) ? priority : "medium";

    const newTask = await createTask({
      title,
      description: description || "",
      status: taskStatus,
      priority: taskPriority,
    });

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
