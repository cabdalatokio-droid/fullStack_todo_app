
import { Calendar, Flag } from "lucide-react";

const priorityConfig = {
  low: {
    label: "Low",
    color:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  medium: {
    label: "Medium",
    color:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  high: {
    label: "High",
    color:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
};

const statusConfig = {
  pending: {
    label: "Pending",
    color:
      "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  },
  "in-progress": {
    label: "In Progress",
    color:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  completed: {
    label: "Completed",
    color:
      "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
};

function formatDate(dateString) {
  if (!dateString) return null;

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function TodoItem({ todo }) {
  const priority =
    priorityConfig[todo.priority] || priorityConfig.medium;

  const status =
    statusConfig[todo.status] || statusConfig.pending;

  const isCompleted = todo.status === "completed";

  const dueDate = formatDate(todo.dueDate);

  const isOverdue = (() => {
    if (!todo.dueDate || isCompleted) return false;

    const due = new Date(todo.dueDate);
    const today = new Date();

    due.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    return due < today;
  })();

  return (
    <li className="flex items-start gap-4 p-4 hover:bg-muted/50 transition-colors">
      <div className="flex-1 min-w-0">
        <h3
          className={`font-medium text-foreground ${
            isCompleted
              ? "line-through text-muted-foreground"
              : ""
          }`}
        >
          {todo.task}
        </h3>

        {todo.description && (
          <p className="mt-2 text-sm text-muted-foreground">
            {todo.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">

          {/* Due date */}
          {dueDate && (
            <span
              className={`flex items-center gap-1 text-muted-foreground ${
                isOverdue ? "text-destructive font-medium" : ""
              }`}
            >
              <Calendar className="size-3.5" />

              {dueDate}

              {isOverdue && "(Overdue)"}
            </span>
          )}

          {/* Priority */}
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${priority.color}`}
          >
            <Flag className="size-3.5" />
            {priority.label}
          </span>

          {/* Status */}
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full ${status.color}`}
          >
            {status.label}
          </span>

        </div>
      </div>
    </li>
  );
}
