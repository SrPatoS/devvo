export interface AppErrorParams {
  message?: string;
  errors?: { field: string; message: string }[];
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errors?: { field: string; message: string }[];

  constructor(
    message: string,
    statusCode: number,
    errors?: { field: string; message: string }[]
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Requisição inválida", 400, params.errors);
  }
}

export class UnauthorizedError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Não autorizado", 401, params.errors);
  }
}

export class ForbiddenError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Acesso negado", 403, params.errors);
  }
}

export class NotFoundError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Recurso não encontrado", 404, params.errors);
  }
}

export class ConflictError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Conflito de dados", 409, params.errors);
  }
}

export class InternalServerError extends AppError {
  constructor(params: AppErrorParams = {}) {
    super(params.message ?? "Erro interno do servidor", 500, params.errors);
  }
}
