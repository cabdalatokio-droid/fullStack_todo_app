
import { useEffect, useState } from "react";

import { getTodos,updateTodoStatus,deleteTodo,updateTodo} from "@/Services/apiRequests";
import TodoItem from "./TodoItem";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import TodoForm from "./TodoForm";
import toast from "react-hot-toast";

 const TodoList=()=>{
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadTodos = async () => {
      try {
        const { data } = await getTodos();
        console.log(data)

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

  if (loading) {
    return (
      <Card className="mt-6">
        <CardContent className="py-24 text-center text-muted-foreground">
          Loading your tasks...
        </CardContent>
      </Card>
    );
  }

  const filteredTodos = todos.filter((todo) =>
    todo.task.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="mt-6">
      <CardContent className="py-0">
        <div className="flex items-center justify-between mb-4">
          <Input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
          <TodoForm />
        </div>
        {filteredTodos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <p className="mb-2">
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
                onDelete={deleteTodo}
                onUpdateStatus={(todoId, status) =>
                  updateTodoStatus(status, todoId)
                }
                onEdit={updateTodo}
              />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
export default TodoList