import type { Task } from "@/types";
import { Button } from "./ui/button";

interface Props {
    task: Task;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
    isEditing?: boolean;
    dimmed?: boolean;
}

export default function TaskItem({ task, onToggle, onDelete, onEdit, isEditing = false, dimmed = false }: Props) {
    return (
        <li
            className={`task-item py-4 items-center flex justify-between border-b ${task.completed ? 'opacity-60' : ''
                } 
                ${isEditing ? 'bg-white shadow-lg scale-105 z-10 relative border rounded' : ''}
                ${dimmed ? 'opacity-40 pointer-events-none' : ''}
                ${task.completed ? 'opacity-60' : ''}
                `}
        >

            <div className='flex items-center gap-3'>
                <input
                    type='checkbox'
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className='w-4 h-4 ml-3 cursor-pointer'
                />
                <span
                    className={`text-lg cursor-pointer select-none ${task.completed ? 'line-through text-gray-500' : ''
                        }`}
                    onClick={() => onToggle(task.id)}
                >
                    {task.title}
                </span>
            </div>

            <div className='pr-2 gap-3 flex'>
                <Button variant={'outline'} onClick={() => onEdit(task.id)}>
                    Edit
                </Button>
                <Button
                    className='bg-red-800 text-white'
                    variant={'outline'}
                    onClick={() => onDelete(task.id)}
                >
                    Delete
                </Button>
            </div>
        </li>
    );
}
