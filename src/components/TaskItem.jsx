import React from 'react';
import { Trash2, Check } from 'lucide-react';
import './TaskItem.css';

export default function TaskItem({ task, onToggle, onDelete }) {
    return (
        <div className="task-item">
            <div className="task-content">
                <label className="task-checkbox-container">
                    <input
                        type="checkbox"
                        checked={task.isCompleted}
                        onChange={() => onToggle(task.id, !task.isCompleted)}
                    />
                    <div className="custom-checkbox">
                        {task.isCompleted && <Check size={14} strokeWidth={3} />}
                    </div>
                </label>
                <span className={`task-text ${task.isCompleted ? 'completed' : ''}`}>
                    {task.text}
                </span>
            </div>

            <div className="task-actions">
                <button
                    className="btn-icon danger"
                    onClick={() => onDelete(task.id)}
                    aria-label="Delete task"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
