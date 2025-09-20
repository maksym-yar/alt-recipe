import { Task } from '../types';

const KEY = 'tasks';

export const loadTasksFromLocalStorage = (): Task[] => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
};

export const saveTasksToLocalStorage = (tasks: Task[]) => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};
