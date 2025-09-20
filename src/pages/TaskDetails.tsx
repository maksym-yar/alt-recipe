import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTasksCtx } from '../context/TasksContext';

export default function TaskDetails() {
  const { id } = useParams<{ id: string }>();
  const { tasks, update, remove, toggle } = useTasksCtx();
  const navigate = useNavigate();
  const task = useMemo(() => tasks.find((t) => t.id === id), [tasks, id]);

  const [title, setTitle] = useState(task?.title ?? '');
  const [desc, setDesc] = useState(task?.description ?? '');

  if (!task) return <div>Task not found</div>;

  const save = () => {
    update({ ...task, title: title.trim() || 'Untitled', description: desc });
  };

  const del = () => {
    remove(task.id);
    navigate('/');
  };

  return (
    <>
      <header className="max-w-3xl mx-auto mb-6">
        <Link
          to="/"
          className="text-2xl text-blue-400 hover:text-blue-600 font-semibold"
        >
          {'<- Home Page'}
        </Link>
      </header>
      <div className="bg-white p-4 rounded shadow space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">{task.title}</h2>
            <div className="text-sm text-gray-500">
              {new Date(task.createdAt).toLocaleString()}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm">{task.done ? 'Done' : 'Open'}</div>

            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggle(task.id)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded"
          />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full border p-2 rounded h-40"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={del}
              className="px-3 py-1 rounded bg-red-100 text-red-700"
            >
              Delete
            </button>
            <button
              onClick={save}
              disabled={!title}
              className="px-3 py-1 rounded bg-green-600  transition-colors duration-500 text-white disabled:bg-gray-400"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
