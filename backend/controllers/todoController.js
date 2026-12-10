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

     todo.save();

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