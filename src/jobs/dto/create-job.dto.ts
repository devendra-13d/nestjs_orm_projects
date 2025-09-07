import { IsString } from 'class-validator'

export class CreateJobDto {
    @IsString()
    title: string

    companyId: number

    skillIds: string[]
}