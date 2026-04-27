import {
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import z from "zod";
import { LoginPage } from "./pages/auth/login";
import { ForgotPasswordPage } from "pages/auth/forgot-password";
import { SetPasswordPage } from "pages/auth/set-password";
import { AppLayout } from "layout/app-layout";
import { EntityFormPage } from "pages/entity/form";
import { PAGE_SIZES } from "constant/pagination";
import type { QueryClient } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/tanstack-router";
import { EntityPage } from "pages/entity";
import { queryClient } from "api/client";
import {
  entitiesQueryOptions,
  entityListQueryOptions,
  entityQueryOptions,
} from "api/entity";
import { sessionQueryOptions } from "api/auth";
import { ProfilePage } from "pages/profile";
import { PolicyPage } from "pages/role";
import { PolicyFormPage } from "pages/role/form";
import { userQueryOptions, usersQueryOptions } from "api/user";
import { UserPage } from "pages/user";
import { UserFormPage } from "pages/user/form";
import { ReportPage } from "pages/report";

const duplicateRouteSchema = z.object({
  duplicate: z.string().optional(),
});

const paginationQueryParametersSchema = z.object({
  limit: z.coerce
    .number()
    .refine((value) => PAGE_SIZES.includes(value), {
      message: `Limit must be one of: ${PAGE_SIZES.join(", ")}`,
    })
    .catch(() => 10)
    .default(10),
  direction: z.union([z.literal("next"), z.literal("prev")]).optional(),
  cursor: z.string().optional(),
});

const updateRouteSchema = z.object({
  id: z.uuidv7("Invalid ID format"),
});

const rootRoute = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  component: () => {
    return (
      <NuqsAdapter>
        <Outlet />
      </NuqsAdapter>
    );
  },
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/forgot-password",
  component: ForgotPasswordPage,
});

const setPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/set-password",
  component: SetPasswordPage,
  validateSearch: z.object({
    token: z.uuidv7("Invalid token"),
    type: z.union([z.literal("invite"), z.literal("reset")]),
  }),
});

const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app",
  component: AppLayout,
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(sessionQueryOptions());
    return null;
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/",
  component: () => <div>Dashboard</div>,
  loader: () => ({
    breadcrumb: [{ label: "Dashboard", to: "/" }],
  }),
});

const entityRoute = createRoute({
  path: "entity",
  getParentRoute: () => appLayoutRoute,
  component: EntityPage,
  validateSearch: (search) =>
    paginationQueryParametersSchema
      .extend({
        name: z.coerce
          .string("Entity name must be a string")
          .max(100, "Entity name must be at most 100 characters")
          .optional(),
        region: z
          .string("Entity region must be a string")
          .max(100, "Entity region must be at most 100 characters")
          .optional(),
        status: z
          .string("Entity status must be a string")
          .max(50, "Entity status must be at most 50 characters")
          .optional(),
      })
      .parse(search),
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    context.queryClient.ensureQueryData(entitiesQueryOptions(deps));
    return {
      breadcrumb: [{ label: "Entity", to: "/entity" }],
    };
  },
});

const createEntityRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/entity/form",
  component: EntityFormPage,
  loader: () => ({
    breadcrumb: [
      { label: "Entity", to: "/entity" },
      { label: "Create Entity", to: "/entity/form" },
    ],
  }),
});

const updateEntityRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/entity/form/$id",
  component: EntityFormPage,
  validateSearch: duplicateRouteSchema,
  params: updateRouteSchema,
  loader: ({ context, params }) => {
    context.queryClient.ensureQueryData(entityQueryOptions(params.id));
    return {
      breadcrumb: [
        { label: "Entity", to: "/entity" },
        { label: "Update Entity", to: `/entity/form/${params.id}` },
      ],
    };
  },
});

const reportRoute = createRoute({
  path: "report",
  getParentRoute: () => appLayoutRoute,
  component: ReportPage,
  validateSearch: (search) =>
    paginationQueryParametersSchema
      .extend({
        name: z.coerce
          .string("Entity name must be a string")
          .max(100, "Entity name must be at most 100 characters")
          .optional(),
        status: z
          .string("Entity status must be a string")
          .max(50, "Entity status must be at most 50 characters")
          .optional(),
      })
      .parse(search),
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    context.queryClient.ensureQueryData(entitiesQueryOptions(deps));
    return {
      breadcrumb: [{ label: "Report", to: "/report" }],
    };
  },
});

const createReportRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/report/form",
  component: () => {
    "Report Form";
  },
  loader: () => ({
    breadcrumb: [
      { label: "Report", to: "/report" },
      { label: "Create Report", to: "/report/form" },
    ],
  }),
});

const updateReportRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/report/form/$id",
  component: () => {
    "Update Form";
  },
  validateSearch: duplicateRouteSchema,
  params: updateRouteSchema,
  loader: ({ context, params }) => {
    context.queryClient.ensureQueryData(entityQueryOptions(params.id));
    return {
      breadcrumb: [
        { label: "Report", to: "/report" },
        { label: "Update Report", to: `/report/form/${params.id}` },
      ],
    };
  },
});

const userRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/user",
  validateSearch: (search) =>
    paginationQueryParametersSchema
      .extend({
        name: z.coerce
          .string("User name must be a string")
          .max(100, "User name must be at most 100 characters")
          .optional(),
        email: z.email("User email must be a valid email address").optional(),
        status: z
          .string("User status must be a string")
          .max(50, "User status must be at most 50 characters")
          .optional(),
      })
      .parse(search),
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    context.queryClient.ensureQueryData(usersQueryOptions(deps));
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return {
      breadcrumb: [{ label: "User", to: "/user" }],
    };
  },
  component: UserPage,
});

const createUserRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/user/form",
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(entityListQueryOptions());
    context.queryClient.ensureQueryData(sessionQueryOptions());
    return null;
  },
  component: UserFormPage,
});

const updateUserRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/user/form/$id",
  validateSearch: duplicateRouteSchema,
  params: updateRouteSchema,
  loader: ({ context, params }) => {
    context.queryClient.ensureQueryData(userQueryOptions(params.id));
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return null;
  },
  component: UserFormPage,
});

const profileRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/profile",
  component: ProfilePage,
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return null;
  },
});

const policyRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/policy",
  validateSearch: (search) =>
    paginationQueryParametersSchema
      .extend({
        name: z
          .string()
          .max(100, "Policy name must be at most 100 characters")
          .optional(),
        status: z
          .string()
          .max(50, "Policy status must be at most 50 characters")
          .optional(),
      })
      .parse(search),
  loaderDeps: ({ search }) => search,
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return null;
  },
  component: PolicyPage,
});

const createPolicyRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/policy/form",
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return null;
  },
  component: PolicyFormPage,
});

const updatePolicyRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/policy/form/$id",
  validateSearch: duplicateRouteSchema,
  params: updateRouteSchema,
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(sessionQueryOptions());
    context.queryClient.ensureQueryData(entityListQueryOptions());
    return null;
  },
  component: PolicyFormPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  forgotPasswordRoute,
  setPasswordRoute,
  appLayoutRoute.addChildren([
    dashboardRoute,
    entityRoute,
    createEntityRoute,
    updateEntityRoute,
    reportRoute,
    createReportRoute,
    updateReportRoute,
    userRoute,
    createUserRoute,
    updateUserRoute,
    profileRoute,
    policyRoute,
    createPolicyRoute,
    updatePolicyRoute,
  ]),
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
  context: {
    queryClient,
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export const RouteProvider = () => {
  return <RouterProvider router={router} />;
};
