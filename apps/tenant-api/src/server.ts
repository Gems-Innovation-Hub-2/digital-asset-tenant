import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { errorMiddleware } from "@digital-asset/error";
import { userController } from "./user/controller";
import { roleController } from "./role/controller";
import { entityController } from "./entity/controller";
import { authController } from "./auth/controller";

const app = new Elysia()
  .use(
    cors({
      origin: true,
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization", "x-entity"],
    }),
  )
  .use(errorMiddleware())
  .use(authController)
  .use(entityController)
  .use(roleController)
  .use(userController)
  .listen(4003);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname?.toString() ?? "Unknown host"}:${app.server?.port?.toString() ?? "Unknown port"}`,
);

export type TenantApp = typeof app;
