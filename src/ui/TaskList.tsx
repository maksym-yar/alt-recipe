import { useTasksCtx } from '../context/TasksContext';
import TaskItem from './TaskItem';

export default function TaskList() {
  const { tasks } = useTasksCtx();

  if (tasks.length === 0)
    return <div className="text-center text-gray-500">No tasks</div>;

  return (
    <ul className="space-y-2">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  );
}
