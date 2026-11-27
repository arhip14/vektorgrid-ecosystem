export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    requestId?: string;
  };
}

export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  errors?: Record<string, string[]>;
}

export type RoleCode =
  | "SUPER_ADMIN"
  | "ADMINISTRATOR"
  | "CEO"
  | "CTO"
  | "PROJECT_MANAGER"
  | "SALES_MANAGER"
  | "BUSINESS_ANALYST"
  | "DEVELOPER"
  | "QA_ENGINEER"
  | "DESIGNER"
  | "HR_MANAGER"
  | "ACCOUNTANT"
  | "EMPLOYEE"
  | "CLIENT";
