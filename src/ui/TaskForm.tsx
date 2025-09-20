import React, { useState } from 'react';
import { useTasksCtx } from '../context/TasksContext';

export default function TaskForm() {
  const { add } = useTasksCtx();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    add(title.trim(), desc.trim());
    setTitle('');
    setDesc('');
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white p-4 rounded shadow flex flex-col gap-3"
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="border p-2 rounded"
      />
      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Description"
        className="border p-2 rounded"
      />
      <button
        disabled={!title}
        className="px-4 py-2 transition-colors duration-500 bg-blue-600 text-white rounded disabled:bg-gray-400"
      >
        Add
      </button>
    </form>
  );
}
