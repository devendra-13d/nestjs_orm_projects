import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from '../users/dto/create.user.dto'

@Injectable()
export class UsersService {

    constructor(@InjectRepository(User) private repo: Repository<User>) { }

    findAll(): Promise<User[]> {
        return this.repo.find();
    }

    findOne(email: string): Promise<User | null> {
        return this.repo.findOne({ where: { email } });
    }

    create(dto: Partial<User>): Promise<User | null> {
        const user = this.repo.create(dto);
        return this.repo.save(user);
    }

    async delete(email: string) {
        await this.repo.delete(email);
    }
}
