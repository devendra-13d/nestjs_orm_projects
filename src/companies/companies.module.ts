import { Module } from '@nestjs/common';
import { CompaniesController } from './companies.controller';
import { CompaniesService } from './companies.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from './company.entity';
import { Job } from 'src/jobs/job.entity';
import { Skill } from 'src/skills/skill.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Company, Job])],
    controllers: [CompaniesController],
    providers: [CompaniesService],
    exports: [CompaniesService]
})
export class CompaniesModule { }
