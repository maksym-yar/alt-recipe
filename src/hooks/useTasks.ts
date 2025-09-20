import { useReducer, useCallback } from 'react';
import { Task } from '../types';
import {
  loadTasksFromLocalStorage,
  saveTasksToLocalStorage,
} from '../lib/storage';

type Action =
  | { type: 'ADD'; payload: Task }
  | { type: 'REMOVE'; payload: string }
  | { type: 'UPDATE'; payload: Task }
  | { type: 'TOGGLE'; payload: string };

const reducer = (state: Task[], action: Action): Task[] => {
  switch (action.type) {
    case 'ADD': {
      const newState = [action.payload, ...state];

      saveTasksToLocalStorage(newState);

      return newState;
    }

    case 'REMOVE': {
      const newState = state.filter((t) => t.id !== action.payload);

      saveTasksToLocalStorage(newState);

      return newState;
    }

    case 'UPDATE': {
      const newState = state.map((t) =>
        t.id === action.payload.id ? action.payload : t,
      );

      saveTasksToLocalStorage(newState);

      return newState;
    }

    case 'TOGGLE': {
      const newState = state.map((t) =>
        t.id === action.payload ? { ...t, done: !t.done } : t,
      );

      saveTasksToLocalStorage(newState);

      return newState;
    }

    default:
      return state;
  }
};

const uid = () => Math.random().toString(36).slice(2, 9);

export const useTasks = () => {
  const [tasks, dispatch] = useReducer(reducer, loadTasksFromLocalStorage());

  const add = useCallback(
    (title: string, description: string) =>
      dispatch({
        type: 'ADD',
        payload: {
          id: uid(),
          title,
          description,
          done: false,
          createdAt: new Date().toISOString(),
        },
      }),
    [],
  );

  const remove = useCallback(
    (id: string) => dispatch({ type: 'REMOVE', payload: id }),
    [],
  );
  const update = useCallback(
    (task: Task) => dispatch({ type: 'UPDATE', payload: task }),
    [],
  );
  const toggle = useCallback(
    (id: string) => dispatch({ type: 'TOGGLE', payload: id }),
    [],
  );

  return { tasks, add, remove, update, toggle };
};
