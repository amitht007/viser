import { AppDataSource } from "@/lib/data-source";
import { Questions } from "@/entity/questions.entity";

export const QuestionsRepository = AppDataSource.getRepository(Questions).extend({
    // 
    async findAll(){
        return this.find({relations:["solutions"]})
    },
    async findById(){
        return this.findOne({where:{id},relations:["solutions"]});
    },
    async createQuestion(data:Partial<Questions>){
        const question = this.create(data);
        return this.save(question);
    }

})