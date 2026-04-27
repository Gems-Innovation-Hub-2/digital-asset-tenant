import { Link, useMatches } from "@tanstack/react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@digital-asset/ui/components/breadcrumb";

type BreadcrumbItem = {
  label: string;
  to: string;
};

export const AppBreadcrumb = () => {
  const matches = useMatches();

  const crumbs: BreadcrumbItem[] = matches
    .flatMap((match) => {
      const breadcrumb = match.loaderData?.breadcrumb;
      // Handle if breadcrumb exists and is an array
      if (Array.isArray(breadcrumb)) {
        return breadcrumb;
      }
      return [];
    })
    .filter((crumb): crumb is BreadcrumbItem => {
      return (
        "label" in crumb &&
        "to" in crumb &&
        typeof crumb.label === "string" &&
        typeof crumb.to === "string"
      );
    });

  if (!crumbs.length) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          return (
            <BreadcrumbItem key={`${crumb.to}-${index.toString()}`}>
              {isLast ? (
                <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
              ) : (
                <>
                  <BreadcrumbLink>
                    <Link to={crumb.to}>{crumb.label}</Link>
                  </BreadcrumbLink>
                  <BreadcrumbSeparator />
                </>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
