import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Company } from './company.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CompaniesService {

    constructor(@InjectRepository(Company) private readonly repo: Repository<Company>) { }

    createCompany(companydto: Partial<Company>): Promise<Company | null> {
        const company = this.repo.create(companydto);
        return this.repo.save(company);
    }

    finsJobsPerCompany(companyName: string) {
        return this.repo.count({
            relations: ['jobs'],
            where: {
                name: companyName
            }
        })
    }

    // finsJobsPerCompany(companyName: string) {
    //     return this.repo
    //         .createQueryBuilder('companies')
    //         .leftJoinAndSelect('companies.jobs', 'jobs')
    //         .where('companies.name=:name', { name: companyName })
    //         .getCount()
    // }

    // REPO:
    // findCompanies(role: string) {
    //     return this.repo.find({
    //         relations: ['jobs'],
    //         where: {
    //             jobs: {
    //                 title: role
    //             }
    //         },
    //         take: 3
    //     })
    // }

    // Query builder
    // async findCompanies(role: string) {
    //     return await this.repo
    //         .createQueryBuilder('companies')
    //         .leftJoin('companies.jobs', 'jobs')
    //         .where('jobs.title=:title', { title: role })
    //         .limit(3)
    //         .getManyAndCount();
    // }

    //Raw sql query
    async findCompanies(role: string) {
        const query = ` SELECT * 
                        FROM test_schema.companies c
                        LEFT JOIN test_schema.jobs j ON j."companyId"=c.id
                        WHERE j.title=$1    
                    `
        const companies = await this.repo.query(query, [role])
        return companies;
    }
}
