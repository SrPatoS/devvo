import type { Context } from "hono";
import { CreateTransactionUseCase } from "./use-cases/create-transaction.usecase.ts";
import { TransactionModuleModel } from "./transaction-module.schema.ts";

export class TransactionModuleController {
  async create(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const useCase = new CreateTransactionUseCase();
    
    const result = await useCase.handle(userId, body);
    return context.json(result);
  }

  async history(context: Context) {
    const userId = context.get("userId") as string;
    const page = Number(context.req.query("page")) || 1;
    const limit = Number(context.req.query("limit")) || 20;

    const skip = (page - 1) * limit;

    const [transactions, total] = await Promise.all([
      TransactionModuleModel.find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      TransactionModuleModel.countDocuments({ userId }),
    ]);

    return context.json({
      success: true,
      data: transactions,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  }
}
