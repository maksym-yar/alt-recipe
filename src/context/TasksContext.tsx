import React, { createContext, useContext } from 'react';
import { useTasks } from '../hooks/useTasks';
import { Task } from '../types';

type Ctx = {
  tasks: Task[];
  add: (title: string, description: string) => void;
  remove: (id: string) => void;
  update: (task: Task) => void;
  toggle: (id: string) => void;
};

const TasksContext = createContext<Ctx | null>(null);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const api = useTasks();
  return <TasksContext.Provider value={api}>{children}</TasksContext.Provider>;
};

export const useTasksCtx = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasksCtx must be used inside TasksProvider');
  return ctx;
};
