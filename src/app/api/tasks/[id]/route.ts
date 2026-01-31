import { NextRequest, NextResponse } from "next/server";
import { getTaskById, updateTask, deleteTask, addCommentToTask } from "@/lib/tasks";
import { TaskStatus, TaskPriority, CommentAuthor } from "@/types/task";

interface RouteParams {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const task = await getTaskById(params.id);
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch task" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();
    const { title, description, status, priority, newComment } = body;

    // Handle adding a new comment
    if (newComment) {
      const validAuthors: CommentAuthor[] = ["surfside", "coral"];
      if (
        typeof newComment.text === "string" &&
        newComment.text.trim() &&
        validAuthors.includes(newComment.author)
      ) {
        const updatedTask = await addCommentToTask(params.id, {
          text: newComment.text.trim(),
          author: newComment.author,
        });
        if (!updatedTask) {
          return NextResponse.json({ error: "Task not found" }, { status: 404 });
        }
        return NextResponse.json(updatedTask);
      }
      return NextResponse.json({ error: "Invalid comment data" }, { status: 400 });
    }

    // Handle regular task updates
    const updates: Record<string, unknown> = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;

    const validStatuses: TaskStatus[] = ["backlog", "todo", "in_progress", "done"];
    const validPriorities: TaskPriority[] = ["low", "medium", "high"];

    if (status !== undefined && validStatuses.includes(status)) {
      updates.status = status;
    }
    if (priority !== undefined && validPriorities.includes(priority)) {
      updates.priority = priority;
    }

    const updatedTask = await updateTask(params.id, updates);
    if (!updatedTask) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json(updatedTask);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update task" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const deleted = await deleteTask(params.id);
    if (!deleted) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 }
    );
  }
}
