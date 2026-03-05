import React, { useState, useEffect } from 'react';
import { LogOut, Plus, ListTodo } from 'lucide-react';
import TaskItem from '../components/TaskItem';
import { getTasks, addTask, updateTask, deleteTask } from '../services/db';
import './Dashboard.css';

export default function Dashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [newTaskText, setNewTaskText] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed

    // Load tasks on mount and when user changes
    useEffect(() => {
        if (user) {
            setTasks(getTasks(user.id));
        }
    }, [user]);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;

        const newTask = addTask(user.id, newTaskText.trim());
        setTasks([...tasks, newTask]);
        setNewTaskText('');
    };

    const handleToggleTask = (taskId, isCompleted) => {
        updateTask(taskId, { isCompleted });
        setTasks(tasks.map(t => t.id === taskId ? { ...t, isCompleted } : t));
    };

    const handleDeleteTask = (taskId) => {
        deleteTask(taskId);
        setTasks(tasks.filter(t => t.id !== taskId));
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'active') return !task.isCompleted;
        if (filter === 'completed') return task.isCompleted;
        return true;
    });

    return (
        <div className="glass-panel dashboard-container">
            <header className="dashboard-header">
                <div className="header-info">
                    <h1 className="gradient-text">My Tasks</h1>
                    <p>{user.email}</p>
                </div>
                <button className="btn-logout" onClick={onLogout}>
                    <LogOut size={16} /> Logout
                </button>
            </header>

            <form className="task-input-section" onSubmit={handleAddTask}>
                <input
                    type="text"
                    className="input-field"
                    placeholder="What needs to be done?"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                />
                <button type="submit" className="btn-primary" disabled={!newTaskText.trim()}>
                    <Plus size={20} /> Add
                </button>
            </form>

            <div className="filter-tabs">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All tasks
                </button>
                <button
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => setFilter('active')}
                >
                    Active
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => setFilter('completed')}
                >
                    Completed
                </button>
            </div>

            <div className="tasks-list">
                {filteredTasks.length === 0 ? (
                    <div className="empty-state">
                        <ListTodo size={48} className="empty-icon" />
                        <p>No tasks found. Get started by adding one!</p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
