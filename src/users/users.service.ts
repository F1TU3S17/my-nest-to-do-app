import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private users: User[] = [];

  create(createUserDto: CreateUserDto): User {
    const user = { ...createUserDto, id: Date.now() };
    this.users.push(user);
    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User | undefined {
    let user: User | undefined;
    for (let i = 0; i < this.users.length; i++) {
      if (this.users[i].id === id) {
        user = this.users[i];
        break;
      }
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto): User | undefined {
    let user = this.findOne(id);
    if (user) {
      user = { ...user, ...updateUserDto };
      return user;
    }
    return undefined;
  }

  remove(id: number): User | undefined {
    const user = this.findOne(id);
    if (user) {
      this.users = this.users.filter(user => user.id !== id);
      return user;
    }
    return undefined;
  }

}

