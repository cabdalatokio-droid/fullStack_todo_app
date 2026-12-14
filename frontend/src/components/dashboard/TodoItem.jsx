import {
  Calendar,
  Flag,
  Play,
  Check,
  Circle,
  Trash2,
} from "lucide-react";

import { formatDate } from "../../utils/formateDate";
import TodoForm from "./TodoForm";
import { Button } from "@/components/ui/button";

const priorityConfig = {
  low: {
    label: "Low",
    color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  medium: {
    label: "Medium",
    color: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
  high: {
    label: "High",
    color: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
  },
};

const statusConfig = {
  pending: {
    label: "Pending",
    dot: "bg-gray-400",
  },
  "in-progress": {
    label: "In Progress",
    dot: "bg-brand",
  },
  completed: {
    label: "Completed",
    dot: "bg-emerald-500",
  },
};

const TodoItem = ({
  todo,
  onUpdateStatus,
  onDelete,
  onSelect,
}) => {
  const priority =
    priorityConfig[todo.priority] || priorityConfig.medium;

  const status =
    statusConfig[todo.status] || statusConfig.pending;

  const isCompleted = todo.status === "completed";
  const isPending = todo.status === "pending";

  const dueDate = formatDate(todo.dueDate);

  const isOverdue = (() => {
    if (!todo.dueDate || isCompleted) return false;

    const due = new Date(todo.dueDate);
    const today = new Date();

    due.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    return due < today;
  })();

  const handleRowClick = (e) => {
    if (e.target.closest("button")) return;
    onSelect?.();
  };

  return (
    <li
      onClick={handleRowClick}
      className={`group flex flex-col gap-4 p-4 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:gap-5 sm:p-5 ${
        onSelect ? "cursor-pointer" : ""
      } ${isCompleted ? "bg-muted/20" : ""}`}
    >
      {/* Status icon */}
      <span
        aria-hidden="true"
        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
          isCompleted
            ? "bg-brand text-brand-foreground"
            : todo.status === "in-progress"
              ? "bg-brand-subtle text-brand"
              : "border border-border bg-background text-muted-foreground"
        }`}
      >
        {isCompleted ? (
          <Check className="size-4" strokeWidth={3} />
        ) : todo.status === "in-progress" ? (
          <Play className="size-4" fill="currentColor" />
        ) : (
          <Circle className="size-4" />
        )}
      </span>

      {/* Task, description and meta */}
      <div className="min-w-0 flex-1">
        <h3
          className={`text-[15px] font-semibold leading-snug tracking-tight text-foreground ${
            isCompleted
              ? "text-muted-foreground line-through decoration-muted-foreground/50"
              : ""
          }`}
        >
          {todo.task}
        </h3>

        {todo.description && (
          <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {todo.description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          {/* Status */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-medium text-muted-foreground">
            <span className={`size-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>

          {/* Priority */}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${priority.color}`}
          >
            <Flag className="size-3.5" />
            {priority.label}
          </span>

          {/* Due date */}
          {dueDate && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium ${
                isOverdue
                  ? "border-destructive/30 bg-destructive/10 text-destructive"
                  : "border-border bg-muted/50 text-muted-foreground"
              }`}
            >
              <Calendar className="size-3.5" />
              {dueDate}
              {isOverdue && " · Overdue"}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">

        {/* Start - only for pending tasks */}
        {isPending && (
          <Button
            type="button"
            size="sm"
            onClick={() => onUpdateStatus(todo._id, "in-progress")}
            className="h-8 gap-1.5 bg-brand-subtle px-3 text-brand shadow-xs hover:bg-brand-subtle/70 hover:text-brand"
          >
            <Play className="size-3.5" />
            Start
          </Button>
        )}

        {/* Complete - for unfinished tasks */}
        {!isCompleted && (
          <Button
            type="button"
            size="sm"
            onClick={() => onUpdateStatus(todo._id, "completed")}
            className="h-8 gap-1.5 bg-brand px-3 text-brand-foreground shadow-xs hover:bg-brand/90"
          >
            <Check className="size-3.5" strokeWidth={3} />
            Complete
          </Button>
        )}

        {/* Update / Edit - brand colored */}
        <TodoForm
          todoEdit={todo}
          buttonTitle="Update"
          triggerClassName="h-8 gap-1.5 border border-brand/40 bg-background px-3 text-brand shadow-xs hover:bg-brand-subtle/60 hover:text-brand"
        />

        {/* Delete */}
        <Button
          type="button"
          size="sm"
          variant="destructive"
          onClick={() => onDelete(todo._id)}
          className="h-8 gap-1.5 px-3 shadow-xs"
        >
          <Trash2 className="size-3.5" />
          Delete
        </Button>

      </div>
    </li>
  );
};

export default TodoItem;
