import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@digital-asset/ui/components/card";
import { Container } from "@digital-asset/ui/components/container";
import {
  FieldGroup,
  Field,
  FieldLabel,
} from "@digital-asset/ui/components/field";
import { Skeleton } from "@digital-asset/ui/components/skeleton";

export const EntityContentSkeleton = () => {
  return (
    <>
      <div className="mx-auto max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Entity Details</CardTitle>
            <CardDescription>
              Provide the basic details for this entity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Entity Name</FieldLabel>
                <Skeleton className="h-10 w-full" />
              </Field>
              <Field>
                <FieldLabel>Entity Key</FieldLabel>
                <Skeleton className="h-10 w-full" />
              </Field>
              <Field>
                <FieldLabel>Description</FieldLabel>
                <Skeleton className="h-24 w-full" />
              </Field>
              <Field>
                <FieldLabel>Entity URL</FieldLabel>
                <Skeleton className="h-10 w-full" />
              </Field>
              <Field>
                <FieldLabel>Logo URL</FieldLabel>
                <Skeleton className="h-10 w-full" />
              </Field>
              <Field>
                <FieldLabel>Status</FieldLabel>
                <Skeleton className="h-10 w-full" />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      </div>
      <div>
        <Container maxWidth="lg">
          <div className="flex flex-row items-center justify-end gap-4 p-4">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-40" />
          </div>
        </Container>
      </div>
    </>
  );
};
