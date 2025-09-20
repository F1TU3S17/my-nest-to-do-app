import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('/create')
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get('/all')
  findAll() {
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(+id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }

  @Patch(':id/done')
  updateDoneStatus(@Param('id') id: string, @Body('isCompleted') isCompleted: boolean) {
    return this.tasksService.updateDoneStatus(+id, isCompleted);
  }

  @Get('/status/:status')
  findByStatus(@Param('status') status: string) {
    return this.tasksService.findByStatus(status as any);
  }
  @Get('/priority/:priority')
  findByPriority(@Param('priority') priority: string) {
    return this.tasksService.findByPriority(priority);
  }

  @Get('/overdue')
  findOverdueTasks(@Query('ascending') ascending: string) {
    return this.tasksService.findOverdueTasks(ascending === 'true');
  }

  @Get('/done')
  findDoneTasks(@Query('isCompleted') isCompleted: string) {
    return this.tasksService.findDoneTasks(isCompleted === 'true');
  }
}
