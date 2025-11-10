import { Questions } from "../entity/questions.entity";
import { QuestionsRepository } from "./questions.repository";

export const QuestionsService={
    getAllQuestion:async()=>{
        return QuestionsRepository.findAll();
    },
    getQuestionById: async(id:number)=>{
        return QuestionsRepository.findById();
    },
    createQuestion:async(data:undefined)=>{
        return QuestionsRepository.createQuestion(data);
    }
}