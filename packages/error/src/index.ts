import { Elysia, status, ValidationError } from "elysia";
import z from "zod";
import { prismaErrorClasses } from "@digital-asset/database";

export const isPrismaError = (err: unknown): boolean => {
  return prismaErrorClasses.some(
    (PrismaErrorClass) => err instanceof PrismaErrorClass,
  );
};

interface ValidationErrorPayload {
  message?: string;
}

export const errorMiddleware = () => (app: Elysia) => {
  app.onError(({ error }: { error: unknown }) => {
    if (isPrismaError(error)) {
      console.error("Prisma Error:", error);
      throw status(500, {
        message: "We are unable to process your request. Please try again",
      });
    }

    if (error instanceof ValidationError) {
      console.error("Validation Error:", error.message);
      try {
        const parsed = JSON.parse(error.message) as unknown;
        const validationError = parsed as ValidationErrorPayload;

        const errorMessage = validationError.message ?? "Bad Request";
        throw status(422, { message: errorMessage });
      } catch {
        throw status(422, { message: "Bad Request" });
      }
    }

    if (error instanceof Error) {
      console.error("General Error:", error.message);
      const errorMessage = error.message;
      throw status(500, { message: errorMessage });
    }

    console.error("Unknown Error:", error);
    throw status(500, {
      message: "We are unable to process your request. Please try again",
    });
  });

  return app;
};

export const validationErrorResponse = {
  422: z
    .object({ message: z.string().describe("Error message") })
    .describe("Validation error"),
  401: z
    .object({ message: z.string().describe("Error message") })
    .describe("Unauthorized error"),
  403: z
    .object({ message: z.string().describe("Error message") })
    .describe("Forbidden error"),
  500: z
    .object({ message: z.string().describe("Error message") })
    .describe("Server error"),
};
