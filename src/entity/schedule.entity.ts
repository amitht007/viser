import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity()
export class Schedule{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    last_solved_date:string;

    @Column()
    next_revision_date:string;

}