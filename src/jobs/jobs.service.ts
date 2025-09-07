import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Job } from './job.entity';
import { ILike, In, Repository } from 'typeorm';
import { CreateJobDto } from './dto/create-job.dto';
import { Company } from 'src/companies/company.entity';
import { Skill } from 'src/skills/skill.entity';

@Injectable()
export class JobsService {

    constructor(
        @InjectRepository(Job) private jobRepo: Repository<Job>,
        @InjectRepository(Company) private companyRepo: Repository<Company>,
        @InjectRepository(Skill) private skillRepo: Repository<Skill>
    ) { }

    async createJob(jobdto: CreateJobDto) {

        const company = await this.companyRepo.findOne({ where: { id: jobdto.companyId } });
        if (!company) {
            throw new Error('Company not found');
        }
        const skills = await this.skillRepo.findBy({ id: In(jobdto.skillIds) })
        const job = {
            title: jobdto.title,
            company,
            skills
        };

        return this.jobRepo.save(job);
    }

    async findJobs(companyName: string, jobTitle: string) {
        // tales left joins --> jobs <-- companies; jobs <-- skills
        return this.jobRepo.find({
            relations: ['company', 'skills'],
            where: {
                company: { name: companyName },
                title: ILike(`%${jobTitle}%`)
            }
        })
    }

    async findJobByCompany(companyName: string) {
        return this.jobRepo
            .createQueryBuilder('jobs')
            .leftJoinAndSelect('jobs.company', 'company')
            .leftJoinAndSelect('jobs.skills', 'skills')
            .where('company.name=:name', { name: companyName })
            .andWhere('jobs.title ILIKE :title', { title: '%developer%' })
            .orderBy('jobs.id', 'DESC')
            .limit(10)
            .getMany()
    }
}
