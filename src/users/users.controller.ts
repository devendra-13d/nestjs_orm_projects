import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { userInfo } from 'os';
import { User } from './user.entity';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService) { }

    @Get()
    getAllUsers() {
        return this.userService.findAll();
    }

    @Get()
    getUserByEmail(@Query('email') email: string) {
        return this.userService.findOne(email)
    }

    @Post()
    createUser(@Body() userInfo: Partial<User>) {
        return this.userService.create(userInfo);
    }

    @Delete()
    deleteUser(@Query('email') email: string) {
        return this.userService.delete(email);
    }

}
