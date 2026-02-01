"use client";

import { useTransition } from "react";
import { Trash2, Edit2, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/Button";
import { format } from "date-fns";
import clsx from "clsx";

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  dueDate?: string;
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500",
    "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500",
    completed: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500",
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {task.title}
            </h3>
            <span
              className={clsx(
                "rounded-full px-2.5 py-0.5 text-xs font-medium",
                statusColors[task.status]
              )}
            >
              {task.status.replace("-", " ")}
            </span>
          </div>
          {task.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {task.description}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(task)}
            className="h-8 w-8 text-gray-500 hover:text-blue-600"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task._id)}
            className="h-8 w-8 text-gray-500 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {format(new Date(task.createdAt), "MMM d, yyyy")}
        </div>
        {task.dueDate && (
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            Due: {format(new Date(task.dueDate), "MMM d, yyyy")}
          </div>
        )}
      </div>
    </div>
  );
}
