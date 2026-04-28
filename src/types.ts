export enum TaskStatus {
    Pending = 'pending',
    InProgress = 'in-progress',
    Done = 'done'
}

export interface Task {
    id: Number;
    title: String;
    description?: String;
    status: TaskStatus;
}