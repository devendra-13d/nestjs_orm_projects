import { Module } from '@nestjs/common';
import { JobsController } from './jobs.controller';
import { JobsService } from './jobs.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from './job.entity';
import { Company } from '../companies/company.entity'
import { Skill } from 'src/skills/skill.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Job, Company, Skill])],
    controllers: [JobsController],
    providers: [JobsService],
    exports: [JobsService]
})
export class JobsModule { }
