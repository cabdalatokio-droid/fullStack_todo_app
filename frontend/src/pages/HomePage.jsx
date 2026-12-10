import TodoList from "../components/dashboard/TodoList";

export default function HomePage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Your tasks
        </h1>

        <p className="text-muted-foreground mt-1">
          Organize your work and keep track of your tasks.
        </p>
      </div>

      <TodoList />

    </div>
  );
}