const USERS_KEY = 'todo_users';
const TASKS_KEY = 'todo_tasks';

// Helper to get from local storage
const getFromStorage = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// Helper to set to local storage
const setToStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// --- USER OPERATIONS ---

export const registerUser = (email, password) => {
    const users = getFromStorage(USERS_KEY);
    if (users.find((u) => u.email === email)) {
        throw new Error('User already exists');
    }

    const newUser = {
        id: crypto.randomUUID(),
        email,
        password, // In a real app, this should be hashed
    };

    users.push(newUser);
    setToStorage(USERS_KEY, users);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
};

export const loginUser = (email, password) => {
    const users = getFromStorage(USERS_KEY);
    const user = users.find((u) => u.email === email);

    if (!user) {
        throw new Error('User not found');
    }

    if (user.password !== password) {
        throw new Error('Incorrect password');
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
};

// --- TASK OPERATIONS ---

export const getTasks = (userId) => {
    const tasks = getFromStorage(TASKS_KEY);
    return tasks.filter((task) => task.userId === userId);
};

export const addTask = (userId, text) => {
    const tasks = getFromStorage(TASKS_KEY);
    const newTask = {
        id: crypto.randomUUID(),
        userId,
        text,
        isCompleted: false,
        createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    setToStorage(TASKS_KEY, tasks);
    return newTask;
};

export const updateTask = (taskId, updates) => {
    const tasks = getFromStorage(TASKS_KEY);
    const taskIndex = tasks.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
        throw new Error('Task not found');
    }

    tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
    setToStorage(TASKS_KEY, tasks);
    return tasks[taskIndex];
};

export const deleteTask = (taskId) => {
    const tasks = getFromStorage(TASKS_KEY);
    const filteredTasks = tasks.filter((t) => t.id !== taskId);
    setToStorage(TASKS_KEY, filteredTasks);
};
