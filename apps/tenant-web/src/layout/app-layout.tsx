import {
  SidebarProvider,
  SidebarTrigger,
} from "@digital-asset/ui/components/sidebar";
import { Outlet } from "@tanstack/react-router";
import { AppBreadcrumb } from "components/breadcrumb";
import { AppSidebar } from "components/sidebar/sidebar";
import { UserMenu } from "components/user-menu";

export const AppLayout = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex flex-col flex-1">
        <header className="flex items-center gap-4 border-b px-4 py-3">
          <SidebarTrigger />
          <AppBreadcrumb />
          <div className="ml-auto">
            <UserMenu />
          </div>
        </header>
        <section className="flex-1 p-6">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
  );
};
