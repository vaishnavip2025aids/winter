
import React, { useEffect, useState } from "react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import API from "../services/api";

const Task = () => {

    const [tasks, setTasks] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        priority: "medium",
    });

    const [editing, setEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks/getTask");

            const result = response.data;

            setTasks(
                Array.isArray(result)
                    ? result
                    : result.data || result.tasks || []
            );

        } catch (error) {
            console.error("Error fetching tasks:", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Reset form
    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            status: "pending",
            priority: "medium",
        });

        setEditId(null);
        setEditing(false);
    };

    // Create and update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editing) {

                await API.put(
                    `/tasks/update/${editId}`,
                    formData
                );

                alert("Task updated successfully");

            } else {

                await API.post(
                    "/tasks/create",
                    formData
                );

                alert("Task created successfully");
            }

            await fetchTasks();
            resetForm();

        } catch (error) {
            console.error("Error saving task:", error);
            console.error("Server response:", error.response?.data);
            console.error("Status code:", error.response?.status);

            alert(
                error.response?.data?.msg ||
                error.response?.data?.message ||
                "Unable to save task"
            );
        }
    };

    // Edit task
    const handleEdit = (task) => {

        setFormData({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
        });

        setEditId(task._id);
        setEditing(true);
    };

    // Delete task
    const handleDelete = async (task) => {

        const id = typeof task === "object"
            ? task?._id || task?.id
            : task;

        if (!id) {
            console.error("Task ID is missing!", task);
            return;
        }

        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {

            await API.delete(`/tasks/delete/${id}`);

            alert("Task deleted successfully");

            await fetchTasks();

        } catch (error) {
            console.error("Error deleting task:", error);
            alert("Unable to delete task");
        }
    };

    return (
        <div className="bg-gray-100 p-6">

            <h1 className="text-3xl font-bold">
                Task Management
            </h1>

            <p className="text-gray-500 mt-2">
                Manage daily tasks
            </p>

            <div className="mt-6 rounded-xl bg-white p-6 shadow-md">

                <h2 className="mb-4 text-xl font-bold text-gray-800">
                    {editing ? "Edit Task" : "Create Task"}
                </h2>

                <TaskForm
                    formData={formData}
                    setFormData={setFormData}
                    onSubmit={handleSubmit}
                    editing={editing}
                />

                {editing && (
                    <button
                        type="button"
                        onClick={resetForm}
                        className="mt-3 rounded bg-gray-500 px-4 py-2 text-white"
                    >
                        Cancel Editing
                    </button>
                )}

            </div>

            <div className="mt-6 text-xl font-bold">

                <h2>
                    All Tasks: {tasks.length}
                </h2>

                <TaskList
                    tasks={tasks}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </div>

        </div>
    );
};

export default Task;
