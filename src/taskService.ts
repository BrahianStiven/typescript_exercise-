import { Task, TaskStatus } from "./types";

const tasks: Task[] = [];

export function addTask(title: String, description?: String): Task {
    const newTask: Task = {
        id: tasks.length +1,
        title,
        description,
        status: TaskStatus.Pending
    };

    tasks.push(newTask);
    return newTask;
}

export function getTasks(): Task[] {
    return tasks;
}

export function updateTaskStatus(id: Number, status: TaskStatus): Task | undefined 
{
    const task = tasks.find((task) => task.id === id);
    

    if (task) {
        task.status = status;
    }

    return task;
}