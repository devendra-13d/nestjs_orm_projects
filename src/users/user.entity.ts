import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, Unique } from "typeorm";

@Entity({ name: 'users' })
@Index(['email'], { unique: true })
export class User {
    @PrimaryGeneratedColumn('increment')
    id: number

    @Column({ length: 200 })
    full_name: string

    @Column({ unique: true })
    email: string

    @Column()
    password: string

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date
}