import { Job } from "src/jobs/job.entity";
import { Column, Entity, PrimaryGeneratedColumn, Index, ManyToMany } from "typeorm";

@Entity('skills')
@Index(['name'], { unique: true })
export class Skill {
    @PrimaryGeneratedColumn('increment')
    id: number

    @Column({ unique: true })
    name: string

    @ManyToMany(() => Job, (jobs) => jobs.skills)
    jobs: Job[]
}