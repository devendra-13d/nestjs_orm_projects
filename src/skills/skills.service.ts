import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Skill } from './skill.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SkillsService {

    constructor(@InjectRepository(Skill) private repo: Repository<Skill>) { }

    createSkill(skilldto: Partial<Skill>): Promise<Skill | null> {
        console.log({ skilldto })
        const skill = this.repo.create(skilldto);
        return this.repo.save(skill);
    }

    // Repo method
    findSkills(companyName: string) {
        return this.repo.find({
            relations: ['jobs', 'jobs.company'],
            where: {
                jobs: {
                    company: {
                        name: companyName
                    }
                }
            }
        })
    }

    // Query builder
    // findSkills(companyName: string) {
    //     return this.repo
    //         .createQueryBuilder('skill')
    //         .leftJoinAndSelect('skill.jobs', 'job')
    //         .leftJoinAndSelect('job.company', 'company')
    //         .where('company.name=:name', { name: companyName })
    //         .getMany();
    // }
}
