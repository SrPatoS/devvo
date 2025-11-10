import type { Context } from "hono";
import { PracticeModuleGetByLessonUseCase } from "./use-cases/practice-module-get-by-lesson.usecase.ts";

export class PracticeModuleController {
  async byLesson(context: Context) {
    const useCase = new PracticeModuleGetByLessonUseCase();
    const lessonId = context.req.param("id");
    console.log(lessonId);
    const result = await useCase.handle(lessonId);
    return context.json(result);
  }
}
