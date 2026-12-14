import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import TodoItem from "./TodoItem";
import TodoDetails from "./TodoDetails";
import TodoForm from "./TodoForm";
import { useTodos, useUpdateTodoStatus, useDeleteTodo } from "@/hooks/useTodos";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const TodoList = () => {
  const [search, setSearch] = useState("");
  const [selectedTodoId, setSelectedTodoId] = useState(null);

  const { data: todos = [], isLoading, error } = useTodos();
  const { mutate: updateStatus } = useUpdateTodoStatus();
  const { mutate: removeTodo } = useDeleteTodo();

  useEffect(() => {
    if (error) {
      toast.error(error.response?.data?.message || "Failed to load tasks");
    }
  }, [error]);

  const filteredTodos = todos.filter((todo) =>
    todo.task.toLowerCase().includes(search.toLowerCase())
  );

  const selectedTodo = todos.find((todo) => todo._id === selectedTodoId) ?? null;

  const handleUpdateStatus = (todoId, status) =>
    updateStatus({ todoId, status }, {
      onError: (err) =>
        toast.error(err.response?.data?.message || "Failed to update task"),
    });

  const handleDelete = (todoId) =>{
    if (!window.confirm("Are you sure you want to delete this task?")) {
    return;
  }
    removeTodo(todoId, {
      onSuccess: () => toast.success("Task deleted successfully"),
      onError: (err) =>
        toast.error(err.response?.data?.message || "Failed to delete task"),
    });
  }

  const handleSelect = (todoId) => setSelectedTodoId(todoId);
  const handleCloseDetails = () => setSelectedTodoId(null);

  if (isLoading) {
    return (
      <Card className="mt-6">
        <CardContent className="py-24 text-center text-muted-foreground">
          Loading your tasks...
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Add Task */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 min-w-0">
          <Input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="flex-none">
          <TodoForm />
        </div>
      </div>

      {/* Todo List */}
      <Card>
        <CardHeader className="pb-0">
          <CardTitle className="text-lg">
            {filteredTodos.length === 0 ? (
              search
                ? "No tasks match your search"
                : "No tasks yet"
            ) : (
              <>
                {filteredTodos.length} {filteredTodos.length === 1 ? "task" : "tasks"}
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <p className="mb-2 font-medium">
                {search ? "No tasks match your search" : "No tasks yet"}
              </p>
              {!search && (
                <p className="text-sm">
                  Create your first task to get started.
                </p>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-border/50">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onDelete={handleDelete}
                  onUpdateStatus={handleUpdateStatus}
                  onSelect={() => handleSelect(todo._id)}
                />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Todo Details Dialog */}
      <TodoDetails
        todo={selectedTodo}
        onClose={handleCloseDetails}
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default TodoList;