import { Elysia, status } from "elysia";
import { z } from "zod";
import { jwtPlugin, jwtSchema, validateJWT } from "@digital-asset/jwt";
import {
  login,
  forgotPassword,
  acceptInvite,
  validateInvite,
  resetPassword,
  validateResetInvitation,
  createSession,
  getUserSession,
  logoutUser,
} from "./service";
import { SessionType } from "@digital-asset/database";

const COOKIE_EXPIRATION = Number(Bun.env["COOKIE_EXPIRATION"]);
const isProduction = Bun.env.NODE_ENV?.toLowerCase() === "production";

export const authController = new Elysia({
  name: "Auth",
  prefix: "/auth",
  tags: ["Auth"],
})
  .use(jwtPlugin)
  .guard(
    {
      cookie: jwtSchema,
      beforeHandle: validateJWT({
        requireContextId: true,
      }),
    },
    (app) =>
      app
        .get(
          "/session",
          async ({ jwt, cookie: { auth } }) => {
            const jwtData = await jwt.verify(auth.value);
            if (!jwtData || !jwtData.jti) {
              return status(401, { message: "Invalid or expired token." });
            }

            try {
              const userInfo = await getUserSession(jwtData.jti);
              return userInfo;
            } catch (error) {
              if (error instanceof Error) {
                return status(401, { message: error.message });
              } else {
                return status(401, { message: "Unauthorized access." });
              }
            }
          },
          {
            detail: {
              summary: "Get user session",
              description: "Retrieve the current user session information",
            },
          },
        )
        .post(
          "/logout",
          async ({ cookie: { auth }, store }) => {
            try {
              await logoutUser(store);
              auth.set({
                value: "",
                httpOnly: true,
                maxAge: 0,
                path: "/",
                secure: isProduction,
                sameSite: "lax",
              });
              return status(200, { message: "Logged out successfully." });
            } catch {
              return status(500, { message: "Failed to logout." });
            }
          },
          {
            detail: {
              summary: "Logout user",
              description: "Logout user and clear auth cookie",
            },
          },
        ),
  )
  .post(
    "/login",
    async ({ jwt, body, server, request, cookie: { auth } }) => {
      try {
        const { user, tenantId } = await login(body);
        const jwtId = Bun.randomUUIDv7();
        const token = await jwt.sign({
          userId: user.id,
          jti: jwtId,
          sessionType: SessionType.TENANT,
          contextId: tenantId,
        });
        const ipInfo = server?.requestIP(request);
        const ipAddress =
          typeof ipInfo === "string" ? ipInfo : ipInfo?.address || "Unknown";

        await createSession({
          userId: user.id,
          jwtId,
          ipAddress: ipAddress,
          userAgent: request.headers.get("user-agent") || "Unknown",
          sessionType: SessionType.TENANT,
          contextId: tenantId,
        });

        auth?.set({
          value: token,
          httpOnly: true,
          maxAge: COOKIE_EXPIRATION,
          path: "/",
          secure: isProduction,
          sameSite: "lax",
        });

        return status(200, { message: "Login successful." });
      } catch (error) {
        console.error(error);
        return status(422, { message: "Invalid credentials." });
      }
    },
    {
      body: z.object({
        email: z.email("Invalid email address"),
        password: z
          .string("Password must be a string")
          .nonempty("Password cannot be empty")
          .min(6, "Password must be at least 6 characters long"),
      }),
      detail: {
        summary: "Login",
        description: "Login user and create session",
      },
    },
  )
  .post("/forgot-password", async ({ body }) => forgotPassword(body.email), {
    body: z.object({
      email: z.email("Invalid email address"),
    }),
    detail: {
      summary: "Reset password",
      description: "Send password reset email to user",
    },
  })
  .get(
    "/validate-reset/:token",
    async ({ params }) => validateResetInvitation(params.token),
    {
      params: z.object(
        {
          token: z.uuidv7("Invalid token format"),
        },
        "Parameter is required",
      ),
      detail: {
        summary: "Validate reset invitation",
        description: "Validate reset invitation URL",
      },
    },
  )
  .post("/reset-password", async ({ body }) => resetPassword(body), {
    body: z.object({
      token: z.uuidv7("Invalid token format"),
      password: z
        .string("Password must be a string")
        .nonempty("Password cannot be empty")
        .min(6, "Password must be at least 6 characters long"),
    }),
    detail: {
      summary: "Reset user password",
      description: "Reset user password",
    },
  })
  .get(
    "/validate-invite/:token",
    async ({ params }) => validateInvite(params.token),
    {
      params: z.object(
        {
          token: z.uuidv7("Invalid token format"),
        },
        "Parameter is required",
      ),
      detail: {
        summary: "Validate user invitation",
        description: "Validate user invitation",
      },
    },
  )
  .post("/accept-invite", async ({ body }) => acceptInvite(body), {
    body: z.object({
      token: z.uuidv7("Invalid token format"),
      password: z
        .string("Password must be a string")
        .nonempty("Password cannot be empty")
        .min(6, "Password must be at least 6 characters long"),
    }),
    detail: {
      summary: "Accept user invitation",
      description: "Accept user invitation",
    },
  });
