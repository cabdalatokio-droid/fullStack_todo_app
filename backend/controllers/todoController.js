import Todo from "../models/todo.js";

export const createTodo = async (req, res) => {
  try {
    const currentUser = req.user._id;

    const { task, description, dueDate, priority } = req.body;

    const todo = new Todo({
      task,
      description,
      dueDate: dueDate ,
      priority,
      user: currentUser
    });

    await todo.save();

    res.status(201).json({
      message: "Task created successfully",
      todo
    });

  } catch (error) {
    console.error("Error creating todo:", error);

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      message: "Invalid Todo data",
      error: error.message
    });
  }

  return res.status(500).json({
    message: "Internal server error"
  });
};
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

//updataStatus of Todo
export const updateTodoStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "in-progress",
      "completed",
    ];

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid todo status",
      });
    }

    // Find todo belonging to the current user
    const todo = await Todo.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    // Check whether the task was already completed
    const wasCompleted = todo.status === "completed";

    // Update status
    todo.status = status;

    // Update completion date
    if (status === "completed") {
      if (!wasCompleted || !todo.completedAt) {
        todo.completedAt = new Date();
      }
    } else {
      todo.completedAt = null;
    }

    await todo.save();

    res.status(200).json({
      message: "Todo status updated successfully",
      todo,
    });

  } catch (error) {
    console.log("Failed to update todo status:", error);

    res.status(500).json({
      message: "Failed to update todo status",
    });
  }
};


export const updateTodo=async(req,res)=>{
 try {
  const{id}=req.params;
   const { task, description, dueDate, priority } = req.body;
   const updateFields={};


 
    if (task !== undefined) updateFields.task = task;
    if (description !== undefined) updateFields.description = description;
    if (dueDate !== undefined) updateFields.dueDate = dueDate;
    if (priority !== undefined) updateFields.priority = priority;



  const todo= await Todo.findOneAndUpdate({
    _id:id,
    user:req.user._id
  },{
    $set:updateFields
  },{
    new:true,
    runValidators: true
  })
     if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    return res.status(200).json({
      message: "Todo updated successfully",
      todo
    });

 } catch (error) {
   return res.status(500).json({
      message: "Failed to update Todo"
    });
 }
}

//Delete todo


export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    res.status(200).json({
      message: "Todo deleted successfully"
    });

  } catch (error) {
    console.log("Failed to delete todo:", error);

    res.status(500).json({
      message: "Failed to delete todo"
    });
  }
};


