const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
    try {
        const todoData = { ...req.body };
        // If employee, they must assign to themselves.
        // If admin, they can assign to any employee, or themselves if not specified.
        if (req.user.role === "employee" || !todoData.employee) {
            todoData.employee = req.user.id;
        }

        const todo = await Todo.create(todoData);
        const populatedTodo = await todo.populate("employee", "name email");
        res.status(201).json(populatedTodo);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getTodos = async (req, res) => {
    try {
        let filter = {};
        // Employees only see their own todos
        if (req.user.role === "employee") {
            filter.employee = req.user.id;
        }

        const todos = await Todo.find(filter).populate("employee", "name email");
        res.json(todos);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        // Employees can only update their own todos
        if (req.user.role === "employee" && todo.employee.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to update this todo" });
        }

        if (req.user.role === "employee") {
            // Employees can only update status
            if (req.body.status !== undefined) todo.status = req.body.status;
        } else {
            // Admin can update all fields
            if (req.body.title !== undefined) todo.title = req.body.title;
            if (req.body.description !== undefined) todo.description = req.body.description;
            if (req.body.priority !== undefined) todo.priority = req.body.priority;
            if (req.body.dueDate !== undefined) todo.dueDate = req.body.dueDate;
            if (req.body.status !== undefined) todo.status = req.body.status;
            if (req.body.employee !== undefined) todo.employee = req.body.employee;
        }

        const updatedTodo = await todo.save();
        const populatedTodo = await updatedTodo.populate("employee", "name email");
        res.json(populatedTodo);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        // Employees can only delete their own todos (admins can delete any)
        if (req.user.role === "employee" && todo.employee.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to delete this todo" });
        }

        await Todo.findByIdAndDelete(req.params.id);
        res.json({
            message: "Todo Deleted Successfully"
        });
    } catch (error) {
        console.log(error);  
        res.status(500).json(error);
    }
};