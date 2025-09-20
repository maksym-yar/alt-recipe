import React from 'react';
import { Task } from '../types';
import { useTasksCtx } from '../context/TasksContext';
import { Link } from 'react-router-dom';

export default function TaskItem({ task }: { task: Task }) {
  const { remove, toggle } = useTasksCtx();
  return (
    <li className="bg-white p-3 rounded flex items-start justify-between shadow-sm">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggle(task.id)}
          className="mt-1"
        />
        <div>
          <Link
            to={`/task/${task.id}`}
            className={`block font-medium ${task.done ? 'line-through text-gray-400' : ''}`}
          >
            {task.title}
          </Link>
          <div
            className={`text-sm ${task.done ? 'text-gray-400' : 'text-gray-600'}`}
          >
            {task.description.slice(0, 120)}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => remove(task.id)}
          className="px-2 py-1 rounded bg-red-100 text-red-700"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
