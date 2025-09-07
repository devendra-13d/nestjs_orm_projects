import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { Job } from './job.entity';
import { CreateJobDto } from './dto/create-job.dto';

@Controller('jobs')
export class JobsController {

    constructor(private readonly jobService: JobsService) { }

    @Post()
    create(@Body() jobdto: CreateJobDto) {
        return this.jobService.createJob(jobdto);
    }

    @Get('/findJobs')
    findJobs(
        @Query('companyName') companyName: string,
        @Query('jobTitle') jobTitle: string
    ) {
        // return this.jobService.findJobs(companyName);
        return this.jobService.findJobByCompany(companyName);
    }

}
