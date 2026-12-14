import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar, Flag, CheckCircle2, Play } from "lucide-react";
import { formatDate } from "@/utils/formateDate";

const priorityConfig = {
  low: {
    label: "Low",
    color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  medium: {
    label: "Medium",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  high: {
    label: "High",
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
};

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  },
  "in-progress": {
    label: "In Progress",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
};

const TodoDetails = ({ todo, onClose, onUpdateStatus, onDelete, onEdit }) => {
  if (!todo) return null;

  const priority = priorityConfig[todo.priority] || priorityConfig.medium;
  const status = statusConfig[todo.status] || statusConfig.pending;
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

  return (
    <Dialog open={!!todo} onOpenChange={onClose}>
      <DialogContent className="max-w-lg sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">{todo.task}</DialogTitle>
          <DialogDescription>View and manage task details</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          {/* Description */}
          {todo.description && (
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</Label>
              <div className="whitespace-pre-line rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground/80">
                {todo.description}
              </div>
            </div>
          )}

          {/* Meta info grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Status */}
            <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3.5">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</Label>
              <div>
                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${status.color}`}>
                  {status.label}
                </span>
              </div>
            </div>

            {/* Priority */}
            <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3.5">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Priority</Label>
              <div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${priority.color}`}>
                  <Flag className="size-3.5" />
                  {priority.label}
                </span>
              </div>
            </div>

            {/* Due date */}
            {dueDate && (
              <div className="space-y-2 rounded-lg border border-border bg-muted/30 p-3.5 sm:col-span-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Due date</Label>
                <div className={`flex items-center gap-2 text-sm ${isOverdue ? "text-destructive" : "text-foreground/80"}`}>
                  <Calendar className="size-4" />
                  <span className={isOverdue ? "font-medium" : ""}>
                    {dueDate}
                    {isOverdue && " · Overdue"}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons - brand styles */}
          <div className="flex flex-wrap gap-3 pt-4 border-t">
            {isPending && (
              <Button
                onClick={() => {
                  onUpdateStatus(todo._id, "in-progress");
                  onClose();
                }}
                className="flex-1 bg-brand-subtle text-brand shadow-xs hover:bg-brand-subtle/70 hover:text-brand"
              >
                <Play className="size-4 mr-2" />
                Start Task
              </Button>
            )}
            {!isCompleted && (
              <Button
                onClick={() => {
                  onUpdateStatus(todo._id, "completed");
                  onClose();
                }}
                className="flex-1 bg-brand text-brand-foreground shadow-xs hover:bg-brand/90"
              >
                <CheckCircle2 className="size-4 mr-2" />
                Mark Complete
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => {
                onEdit(todo);
                onClose();
              }}
              className="flex-1 border-brand/40 text-brand shadow-xs hover:bg-brand-subtle/60 hover:text-brand"
            >
              Edit Task
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onDelete(todo._id);
                onClose();
              }}
              className="flex-1"
            >
              Delete Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TodoDetails;
