import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TasksProvider } from './context/TasksContext';
import Home from './pages/Home';
import TaskDetails from './pages/TaskDetails';

export default function App() {
  return (
    <TasksProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 p-6">
          <main className="max-w-3xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/task/:id" element={<TaskDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TasksProvider>
  );
}
