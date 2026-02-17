import type { Context } from "hono";
import { PostModuleModel } from "../post-module/post-module.schema.ts";
import { BlogPostCreateUseCase } from "./use-cases/blog-post-create.usecase.ts";
import { BlogPostUpdateUseCase } from "./use-cases/blog-post-update.usecase.ts";
import { BlogPostGenerateAIUseCase } from "./use-cases/blog-post-generate-ai.usecase.ts";

export class PostAdminModuleController {
  private createUseCase = new BlogPostCreateUseCase();
  private updateUseCase = new BlogPostUpdateUseCase();
  private generateAIUseCase = new BlogPostGenerateAIUseCase();

  async create(context: Context) {
    const body = await context.req.json();
    try {
      const post = await this.createUseCase.execute(body);
      return context.json({ success: true, data: post }, 201);
    } catch (error: any) {
      return context.json({ success: false, message: error.message }, 400);
    }
  }

  async generateAI(context: Context) {
    try {
      const { topic } = await context.req.json();
      const generatedData = await this.generateAIUseCase.execute(topic);
      return context.json({ success: true, data: generatedData });
    } catch (error: any) {
      return context.json({ success: false, message: error.message }, 400);
    }
  }

  async list(context: Context) {
    const posts = await PostModuleModel.find().sort({ createdAt: -1 });
    return context.json({ success: true, data: posts });
  }

  async getById(context: Context) {
    const id = context.req.param("id");
    const post = await PostModuleModel.findById(id);
    if (!post) {
      return context.json(
        { success: false, message: "Post não encontrado" },
        404
      );
    }
    return context.json({ success: true, data: post });
  }

  async update(context: Context) {
    const id = context.req.param("id");
    const body = await context.req.json();
    try {
      const post = await this.updateUseCase.execute(id, body);
      return context.json({ success: true, data: post });
    } catch (error: any) {
      return context.json({ success: false, message: error.message }, 400);
    }
  }

  async delete(context: Context) {
    const id = context.req.param("id");
    const post = await PostModuleModel.findByIdAndDelete(id);
    if (!post) {
      return context.json(
        { success: false, message: "Post não encontrado" },
        404
      );
    }
    return context.json({ success: true, data: null });
  }
}
