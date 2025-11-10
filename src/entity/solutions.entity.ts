import {Entity, PrimaryGeneratedColumn, Column} from "typeorm";
import { Questions } from "./questions.entity";

@Entity()
export class Solutions{
    @PrimaryGeneratedColumn()
    id:number;

    // foreign key key
    @ManyToOne(()=>Questions)
    @JoinColumn({name:"question_id"})
    // i want to add the primary key that is teh question id, if that is happening here ai'm fine i guess that s the standard
    question:Questions;

    @Column("text")
    solution:string;

    @Column("text")
    note:string;
}