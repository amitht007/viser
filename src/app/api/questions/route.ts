import { NextResponse,NextRequest } from "next/server";
import { QuestionsService } from "@/repo_serv/questions.service";


export async function GET(){
    const questions=await QuestionsService.getAllQuestion();
    return NextResponse.json(questions);
}