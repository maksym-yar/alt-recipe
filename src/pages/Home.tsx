import TaskList from '../ui/TaskList';
import TaskForm from '../ui/TaskForm';

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <header className="max-w-3xl mx-auto mb-6">
        <p className="text-center text-2xl font-semibold">Todo list</p>
      </header>
      <TaskForm />
      <TaskList />
    </div>
  );
}
