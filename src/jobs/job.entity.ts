import { Company } from "src/companies/company.entity";
import { Skill } from "src/skills/skill.entity";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('jobs')
export class Job {

    @PrimaryGeneratedColumn('increment')
    id: number

    @Column()
    title: string

    @ManyToOne(() => Company, (company) => company.jobs, { onDelete: 'CASCADE' })
    company: Company

    @ManyToMany(() => Skill, (skills) => skills.jobs, { cascade: true })
    @JoinTable({ name: 'jobs_skills' })
    skills: Skill[]

}