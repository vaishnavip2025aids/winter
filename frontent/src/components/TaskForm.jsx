
import React from "react";

const TaskForm = ({ formData, setFormData, onSubmit, editing }) => {

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    return (
        <form onSubmit={onSubmit} className="space-y-4">

            <input
                type="text"
                name="title"
                placeholder="Enter task title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full rounded border p-3"
            />

            <textarea
                name="description"
                placeholder="Enter description"
                value={formData.description}
                onChange={handleChange}
                className="w-full rounded border p-3"
            />

            <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded border p-3"
            >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>

            <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full rounded border p-3"
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <button
                type="submit"
                className="rounded bg-blue-600 px-5 py-2 text-white"
            >
                {editing ? "Update Task" : "Create Task"}
            </button>

        </form>
    );
};

export default TaskForm;
