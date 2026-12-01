
import React from "react";

const TaskList = ({ tasks = [], onEdit, onDelete }) => {

    return (
        <div className="mt-5 space-y-4">

            {tasks.length === 0 ? (
                <p className="rounded bg-white p-5 text-gray-500">
                    No tasks available. Create your first task!
                </p>
            ) : (

                tasks.map((task) => (

                    <div
                        key={task._id}
                        className="rounded-lg bg-white p-5 shadow"
                    >

                        <h3 className="text-xl font-bold">
                            {task.title}
                        </h3>

                        <p className="mt-2 text-gray-600">
                            {task.description}
                        </p>

                        <div className="mt-3 flex gap-4 text-sm">

                            <span>
                                Status: {task.status}
                            </span>

                            <span>
                                Priority: {task.priority}
                            </span>

                        </div>

                        <div className="mt-4 flex gap-3">

                            <button
                                onClick={() => onEdit(task)}
                                className="rounded bg-blue-600 px-4 py-2 text-white"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(task._id)}
                                className="rounded bg-red-600 px-4 py-2 text-white"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))

            )}

        </div>
    );
};

export default TaskList;
