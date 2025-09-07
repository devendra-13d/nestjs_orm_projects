import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { Company } from './company.entity';

@Controller('companies')
export class CompaniesController {

    constructor(private readonly comapaniesService: CompaniesService) { }

    @Post()
    create(@Body() companydto: Partial<Company>) {
        return this.comapaniesService.createCompany(companydto);
    }

    @Get('/jobs')
    findJobsPerCompany(@Query('companyName') companyName: string) {
        return this.comapaniesService.finsJobsPerCompany(companyName);
    }

    @Get('/searchByRole')
    findCompanies(@Query('role') role: string) {
        return this.comapaniesService.findCompanies(role);
    }

}
