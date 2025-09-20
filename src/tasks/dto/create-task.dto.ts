import { Priority } from "../enums/priority";
import { TaskStatus } from "../enums/task_status";

export class CreateTaskDto {
    title: string;
    description?: string;
    priority: Priority = Priority.LOW;
    status: TaskStatus = TaskStatus.TODO;
    dueDate?: Date;
    isCompleted: boolean = false;
}
