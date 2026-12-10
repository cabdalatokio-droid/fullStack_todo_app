import Todo from "../models/todo.js";

export const createTodo = async (req, res) => {
  try {
    const currentUser = req.user._id;

    const { task, description, dueDate, priority } = req.body;

    const todo = new Todo({
      task,
      description,
      dueDate: dueDate || null,
      priority,
      user: currentUser
    });

    await todo.save();

    res.status(201).json({
      message: "Task created successfully",
      todo
    });

  } catch (error) {
    console.log("Error creating todo:", error);

    res.status(500).json({
      message: "Creating todo failed"
    });
  }
};

export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({
      user: req.user._id
    })
      .populate({
        path: "user",
        select: "username"
      })
      .sort({
        createdAt: -1
      });

    res.status(200).json({
      todos
    });

  } catch (error) {
    console.log("Failed to load todos:", error);

    res.status(500).json({
      message: "Failed to load todos"
    });
  }
};

// export const toggleTodo = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const todo = await Todo.findOne({
//       _id: id,
//       user: req.user._id
//     });

//     if (!todo) {
//       return res.status(404).json({
//         message: "Todo not found"
//       });
//     }

//     todo.completed = !todo.completed;
//     await todo.save();

//     res.status(200).json({
//       message: "Todo updated successfully",
//       todo
//     });

//   } catch (error) {
//     console.log("Failed to toggle todo:", error);

//     res.status(500).json({
//       message: "Failed to update todo"
//     });
//   }
// };

// export const deleteTodo = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const todo = await Todo.findOneAndDelete({
//       _id: id,
//       user: req.user._id
//     });

//     if (!todo) {
//       return res.status(404).json({
//         message: "Todo not found"
//       });
//     }

//     res.status(200).json({
//       message: "Todo deleted successfully"
//     });

//   } catch (error) {
//     console.log("Failed to delete todo:", error);

//     res.status(500).json({
//       message: "Failed to delete todo"
//     });
//   }
// };
