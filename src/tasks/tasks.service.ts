import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';
import { TaskStatus } from './enums/task_status';
import { throws } from 'assert';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  create(createTaskDto: CreateTaskDto) {
    const newTask: Task = {
      ...createTaskDto,
      id: Date.now(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

    findAll() {
      return this.tasks;
  }

  findOne(id: number) {
    return this.tasks.find(task => task.id === id);
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    const task: Task | undefined = this.tasks.find(task => task.id === id);
    if (task != undefined) {
      Object.assign(task, updateTaskDto);
    }
    return task;
  }

  remove(id: number) {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      const [removedTask] = this.tasks.splice(index, 1);
      return removedTask;
    }
    return null;
  }

  updateDoneStatus(id: number, isCompleted: boolean): Task | undefined {
    const task = this.findOne(id);
    if (!task) {
      return undefined;
    }
    task.isCompleted = isCompleted;
    return task;
  }

  findByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter(task => task.status === status);
  }

  findByPriority(priority: string): Task[] {
    return this.tasks.filter(task => task.priority === priority);
  }

  findOverdueTasks(ascending: boolean): Task[] {
    const now = new Date();
    const overdueTasks = this.tasks.filter(task => task.dueDate !== undefined && task.dueDate < now && !task.isCompleted);
    return ascending
      ? overdueTasks.sort((a, b) => 
          ((a.dueDate ? a.dueDate.getTime() : 0) - (b.dueDate ? b.dueDate.getTime() : 0))
        )
      : overdueTasks.sort((a, b) => 
          ((b.dueDate ? b.dueDate.getTime() : 0) - (a.dueDate ? a.dueDate.getTime() : 0))
        );
  }

  findDoneTasks(isCompleted: boolean): Task[] {
    return this.tasks.filter(task => task.isCompleted === isCompleted);
  }


}
