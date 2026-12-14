import { useEffect, useState } from "react";

import { getTodos, updateTodoStatus, deleteTodo } from "@/Services/apiRequests";
import TodoItem from "./TodoItem";
import TodoDetails from "./TodoDetails";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import TodoForm from "./TodoForm";
import toast from "react-hot-toast";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadTodos = async () => {
      try {
        const { data } = await getTodos();

        if (!cancelled) {
          setTodos(data.todos ?? []);
        }
      } catch (error) {
        if (!cancelled) {
          const message =
            error.response?.data?.message || "Failed to load tasks";

          toast.error(message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadTodos();
    window.addEventListener("todos:changed", loadTodos);

    return () => {
      cancelled = true;
      window.removeEventListener("todos:changed", loadTodos);
    };
  }, []);

  const filteredTodos = todos.filter((todo) =>
    todo.task.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateStatus = (todoId, status) => {
    updateTodoStatus(status, todoId);
  };

  const handleDelete = (todoId) => {
    deleteTodo(todoId);
  };

  const handleEdit = (todo) => {
    setSelectedTodo(todo);
  };

  const handleCloseDetails = () => {
    setSelectedTodo(null);
  };

  if (loading) {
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
                  onSelect={() => setSelectedTodo(todo)}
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
        onEdit={handleEdit}
      />
    </div>
  );
};

export default TodoList;
