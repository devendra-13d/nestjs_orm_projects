import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { SkillsService } from './skills.service';
import { Skill } from './skill.entity';

@Controller('skills')
export class SkillsController {

    constructor(private readonly skillsService: SkillsService) { }

    @Post()
    create(@Body() skilldto: Partial<Skill>) {
        return this.skillsService.createSkill(skilldto);
    }

    @Get('/findSkills')
    findSkills(@Query('companyName') companyName: string) {
        return this.skillsService.findSkills(companyName);
    }
}
