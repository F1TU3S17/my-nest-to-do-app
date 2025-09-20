import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('/create')
  create(@Body() createUserDto: CreateUserDto) {
    console.log("Creating user with data:", createUserDto);
    return this.usersService.create(createUserDto);
  }

  @Get('/all')
  findAll() {
    console.log("Retrieving all users");
    return this.usersService.findAll();
  }

  @Get('/find/:id')
  findOne(@Param('id') id: string) {
    console.log("Retrieving user with ID:", id);
    return this.usersService.findOne(+id);
  }

  @Patch('/update/:id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    console.log("Updating user with ID:", id, "with data:", updateUserDto);
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete('/remove/:id')
  remove(@Param('id') id: string) {
    console.log("Removing user with ID:", id);
    return this.usersService.remove(+id);
  }
}
