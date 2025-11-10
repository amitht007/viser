import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";
import { Questions } from "./questions.entity";

@Entity()
export class Solutions{
    @PrimaryGeneratedColumn()
    id:number;
    // primary key
    @ManyToOne(()=>Questions)
    @JoinColumn({name:"question_id"})
    question:Questions;

    @Column("text")
    solution:string;

    @Column("text")
    note:string;
}