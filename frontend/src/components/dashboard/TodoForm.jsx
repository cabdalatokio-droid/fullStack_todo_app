import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createTodo,updateTodo} from "@/Services/apiRequests";
import { Pencil } from "lucide-react";

const initialData = {
  task: "",
  description: "",
  dueDate: "",
  priority: "medium",
};

 const TodoForm=({todoEdit,buttonTitle,triggerClassName })=>{
  const [formData, setFormData] = useState(() =>
    todoEdit
      ? {
          task: todoEdit.task,
          description: todoEdit.description,
          dueDate: todoEdit.dueDate,
          priority: todoEdit.priority,
        }
      : { ...initialData }
  );
  const [loading, setLoading] = useState(false);



  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.task.trim()) {
      toast.error("Task title is required");
      return;
    }


    setLoading(true);
    const todoData={
         task: formData.task.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null,
        priority: formData.priority,
    }


    try {
      if(todoEdit){
        const {data}= await updateTodo(todoEdit._id, todoData);
        toast.success(data.message || "Todo updated successfully");
      setFormData({ ...initialData });
      window.dispatchEvent(new Event("todos:changed"));
      }
      else{
        const { data } = await createTodo(todoData);
        toast.success(data.message || "Todo created successfully");

      setFormData({ ...initialData });
      window.dispatchEvent(new Event("todos:changed"));

      }
     
      
    }
    
    catch (error) {
      const message =
        error.response?.data?.message || "Failed to create task. Try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };


  const resetForm = useCallback(() => {
    setFormData({ ...initialData });
  }, []);



  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="sm"
            className={
              triggerClassName ||
              "w-full bg-brand text-brand-foreground hover:bg-brand/90"
            }
          >
            {buttonTitle ? (
              <>
                <Pencil className="size-3.5" />
                {buttonTitle}
              </>
            ) : (
              "+ Add Task"
            )}
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Task</DialogTitle>
          <DialogDescription>
            Add a new task to your workspace.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 pt-1">
          <div className="space-y-2">
            <Label htmlFor="task">Task title</Label>
            <Input
              id="task"
              name="task"
              type="text"
              placeholder="e.g. Learn React"
              value={formData.task}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="What do you need to do?"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 items-end">
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due date</Label>
              <Input
                id="dueDate"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2 w-full">
              <Label htmlFor="priority">Priority</Label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full h-9 rounded-md border border-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetForm();
              }}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#0F766E] text-white"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Task"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
export default TodoForm