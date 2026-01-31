"use client";

import { Task, Comment, CommentAuthor, TaskPriority } from "@/types/task";
import { useState, useEffect } from "react";

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onAddComment: (taskId: string, comment: Omit<Comment, "id" | "createdAt">) => void;
}

const priorityColors: Record<TaskPriority, string> = {
  low: "bg-slate-200 text-slate-700",
  medium: "bg-amber-200 text-amber-800",
  high: "bg-rose-200 text-rose-800",
};

const priorityLabels: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

const authorStyles: Record<CommentAuthor, { bg: string; border: string; avatar: string; name: string }> = {
  coral: {
    bg: "bg-seafoam-50",
    border: "border-seafoam-300",
    avatar: "bg-seafoam text-white",
    name: "Coral",
  },
  surfside: {
    bg: "bg-slate-50",
    border: "border-slate-300",
    avatar: "bg-slate-600 text-white",
    name: "Surfside",
  },
};

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes === 1 ? "" : "s"} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours === 1 ? "" : "s"} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays === 1 ? "" : "s"} ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks === 1 ? "" : "s"} ago`;
  }

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function TaskModal({ task, onClose, onAddComment }: TaskModalProps) {
  const [newComment, setNewComment] = useState("");
  const [author, setAuthor] = useState<CommentAuthor>("surfside");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onAddComment(task.id, { text: newComment.trim(), author });
      setNewComment("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const comments = task.comments || [];

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${priorityColors[task.priority]}`}
                >
                  {priorityLabels[task.priority]}
                </span>
                <span className="text-xs text-slate-400 capitalize">
                  {task.status.replace("_", " ")}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-slate-900">{task.title}</h2>
              {task.description && (
                <p className="mt-2 text-slate-600">{task.description}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="flex-1 overflow-y-auto p-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Comments ({comments.length})
          </h3>

          {comments.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm">
              No comments yet. Start the conversation!
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => {
                const style = authorStyles[comment.author];
                return (
                  <div
                    key={comment.id}
                    className={`p-4 rounded-lg border ${style.bg} ${style.border}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${style.avatar}`}
                      >
                        {style.name[0]}
                      </div>
                      <div>
                        <span className="font-medium text-slate-900 text-sm">
                          {style.name}
                        </span>
                        <span className="text-slate-400 text-xs ml-2">
                          {getRelativeTime(comment.createdAt)}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-700 text-sm pl-11">{comment.text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Comment Input */}
        <form onSubmit={handleSubmit} className="p-6 border-t border-slate-200">
          <div className="flex gap-3">
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                rows={2}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-seafoam focus:border-transparent resize-none"
              />
            </div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Post as:</span>
              <button
                type="button"
                onClick={() => setAuthor("surfside")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  author === "surfside"
                    ? "bg-slate-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Surfside
              </button>
              <button
                type="button"
                onClick={() => setAuthor("coral")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  author === "coral"
                    ? "bg-seafoam text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Coral
              </button>
            </div>
            <button
              type="submit"
              disabled={!newComment.trim() || isSubmitting}
              className="px-4 py-2 bg-seafoam text-white rounded-lg hover:bg-seafoam-600 transition-colors font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Posting..." : "Post Comment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
