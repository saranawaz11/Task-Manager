import type { Task } from "@/types";
import TaskItem from "./TaskItem";

interface Props {
    tasks: Task[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
    editingId: number | null;
}

export default function TaskList({ tasks, onToggle, onDelete, onEdit, editingId }: Props) {
    if (tasks.length === 0) return <p>No tasks added yet</p>;
    // sorting tasks completion
    const sortedTasks = [...tasks].sort((a, b) =>
        a.completed === b.completed ? 0 : a.completed ? 1 : -1
    );

    return (
        <div className='text-start pl-4 flex flex-col w-[70%] mx-auto'>
        <h2 className='text-start text-2xl font-bold border-b border-dashed pb-4'>Tasks List</h2>
            <ul className='text-start rounded'>
                {sortedTasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onEdit={onEdit}
                        isEditing={editingId === task.id}
                        dimmed={editingId !== null && editingId !== task.id}
                    />
                ))}
            </ul>
        </div>
    );
}
