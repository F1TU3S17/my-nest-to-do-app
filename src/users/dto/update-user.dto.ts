import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    // Здесь можно добавить дополнительные поля или методы, специфичные для обновления пользователя
}
