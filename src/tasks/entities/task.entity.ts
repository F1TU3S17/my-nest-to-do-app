import { Priority } from "../enums/priority";
import { TaskStatus } from "../enums/task_status";


/// Represents a task entity with various properties.
export class Task {
    id: number;
    title: string;
    description?: string;
    isCompleted: boolean = false;
    priority: Priority;
    status: TaskStatus;
    dueDate?: Date;
}
