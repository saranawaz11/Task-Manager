import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Task } from "./types";
import TaskList from "./components/TaskList";
import { Button } from "./components/ui/button";
import { toast, Toaster } from "sonner";

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const addOrUpdateTask = () => {
    if (!title.trim()) return;
    if (editingId !== null) {
      const originalTask = tasks.find(t => t.id === editingId);
      if (!originalTask) return;

      if (originalTask.title.trim() === title.trim()) {
        // No change, just exit editing
        setEditingId(null);
      } else {
        // Title changed, update task and show toast
        setTasks(
          tasks.map((t) => (t.id === editingId ? { ...t, title: title.trim() } : t))
        );
        toast.success('Task updated successfully!');
        setEditingId(null);
      }
    } else {
      // Adding new task
      const newTask: Task = { id: Date.now(), title: title.trim(), completed: false };
      setTasks([...tasks, newTask]);
      toast.success('Task added successfully!');
    }
    setTitle('');
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
    toast.error('Task deleted successfully')
    if (editingId === id) setEditingId(null);
  };

  const startEditing = (id: number) => {
    const taskIs = tasks.find((task) => task.id === id);
    if (!taskIs) return;
    setTitle(taskIs.title);
    setEditingId(id);
  };

  return (
    <div className='mx-auto text-center w-[80%] min-h-screen flex flex-col items-center justify-center py-10'>
      <Toaster
        position='top-right'
        toastOptions={{
          style: {
            background: 'oklch(26.6% 0.065 152.934)',
            color: 'white'
          },
        }} />
      <h1 className='text-green-950 text-4xl font-extrabold'>
        Task Manager
      </h1>
      <div className='py-7 w-[80%] flex items-center justify-center gap-3 rounded mt-4'>
        <input
          type='text'
          placeholder='Enter task...'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='border rounded p-2 w-[60%]'
          onKeyDown={(e) => e.key === 'Enter' && addOrUpdateTask()}
        />
        <Button 
        variant={'outline'} 
        onClick={addOrUpdateTask} 
        className='hover:bg-green-950 hover:text-white hover:border-none transition-all duration-400'>
          {editingId !== null ? 'Save' : 'Add'}
        </Button>
      </div>
      <div className='h-px w-[80%] bg-black my-4' />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={startEditing}
        editingId={editingId}
      />
    </div>
  );
}
