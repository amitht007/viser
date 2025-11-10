import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { Solutions } from "./solutions.entity";

@Entity()
export class Questions{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column()
    link:string;

    @Column()
    description:string;

    @OneToMany(()=>Solutions, solution=>solution.question)
    solutions:Solutions[];
}