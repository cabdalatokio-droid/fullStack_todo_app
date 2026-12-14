import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTodos,
  createTodo,
  updateTodo,
  updateTodoStatus,
  deleteTodo,
} from "@/Services/apiRequests";

const todosKey = ["todos"];

export const useTodos = () =>
  useQuery({
    queryKey: todosKey,
    queryFn: async () => {
      const { data } = await getTodos();
      return data.todos ?? [];
    },
  });

const useInvalidateTodosMutation = (mutationFn) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todosKey }),
  });
};

export const useCreateTodo = () =>
  useInvalidateTodosMutation(async (todoData) => {
    const { data } = await createTodo(todoData);
    return data;
  });

export const useUpdateTodo = () =>
  useInvalidateTodosMutation(async ({ todoId, updateData }) => {
    const { data } = await updateTodo(todoId, updateData);
    return data;
  });

export const useUpdateTodoStatus = () =>
  useInvalidateTodosMutation(async ({ todoId, status }) => {
    const { data } = await updateTodoStatus(status, todoId);
    return data;
  });

export const useDeleteTodo = () =>
  useInvalidateTodosMutation(async (todoId) => {
    const { data } = await deleteTodo(todoId);
    return data;
  });
