import { Button } from "@digital-asset/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@digital-asset/ui/components/card";
import { Container } from "@digital-asset/ui/components/container";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@digital-asset/ui/components/field";
import { Input } from "@digital-asset/ui/components/input";
import { Textarea } from "@digital-asset/ui/components/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@digital-asset/ui/components/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormMode } from "hooks/use-form-mode";
import { Controller, useForm, useWatch } from "react-hook-form";
import z from "zod";
import {
  MIME_TO_EXTENSION,
  STATUS_LIST,
  type S3AllowedMimeType,
} from "@digital-asset/constant";
import {
  useCreateEntity,
  useDeleteEntity,
  useEntityById,
  useUpdateEntity,
} from "api/entity";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@digital-asset/ui/components/tooltip";
import { LockInput } from "@digital-asset/ui/components/lock-input";
import { removeUndefinedFields } from "@digital-asset/utils";
import { DeleteDialog } from "@digital-asset/ui/components/delete-dialog";
import { Dropzone } from "@digital-asset/ui/components/dropzone";
import { ImagePreview } from "@digital-asset/ui/components/image-preview";
import DefaultImage from "assets/image-file.webp";
import { useState } from "react";
import { toast } from "sonner";
import { useUploadFile } from "hooks/use-upload-file";
import { attachmentSchema, type Attachment } from "constant/validation";
import { EntityContentSkeleton } from "./form-skeleton";

const schema = z.object({
  name: z
    .string("Entity name must be a string")
    .nonempty("Entity name is required")
    .max(100, "Entity name is too long"),
  entityKey: z
    .string("Entity key must be a string")
    .max(50, "Entity key is too long"),
  description: z
    .string("Description must be a string")
    .max(255, "Description is too long")
    .optional(),
  url: z.url("Invalid entity URL"),
  status: z.string("Status must be a string").nonempty("Status is required"),
  logo: attachmentSchema,
});

type EntityData = z.infer<typeof schema>;

export const EntityFormPage = () => {
  const { isEditMode, isDuplicateMode, id } = useFormMode();
  const [displayDeleteDialog, setDisplayDeleteDialog] = useState(false);
  const [displayImagePreview, setDisplayImagePreview] = useState(false);
  const { mutate: createEntity, isPending: isCreating } = useCreateEntity();
  const { mutate: updateEntity, isPending: isUpdating } = useUpdateEntity();
  const { data: entityDetails, isLoading: isFetching } = useEntityById(id);
  const { mutate: deleteEntity, isPending: isDeleting } = useDeleteEntity();
  const { uploadFile } = useUploadFile();
  const isLoading = isCreating || isUpdating || isDeleting;
  const pageTitle = isEditMode ? "Update Entity" : "Create Entity";

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    values: {
      name: isDuplicateMode
        ? `Copy of ${entityDetails?.name ?? ""}`
        : entityDetails?.name || "",
      description: entityDetails?.description ?? undefined,
      status: entityDetails?.status ?? "ACTIVE",
      entityKey: entityDetails?.entityKey ?? "",
      url: entityDetails?.url ?? "",
      logo: entityDetails?.logo ?? null,
    },
  });

  const onSubmit = async (formData: EntityData) => {
    const updatedFormData: Omit<EntityData, "logo"> & {
      logo: Attachment | null;
    } = {
      ...formData,
      logo: null,
    };

    /** Upload file to S3 bucket */
    if (formData.logo instanceof File) {
      const uploadedFile = await uploadFile([
        {
          mimeType: formData.logo.type,
          file: formData.logo,
          isPublic: true,
        },
      ]);

      if (!uploadedFile || !uploadedFile[0]) {
        toast.error("Failed to upload logo file");
        return;
      }

      updatedFormData.logo = {
        fileName: formData.logo.name,
        fileSize: formData.logo.size,
        mimeType: formData.logo.type,
        fileKey: uploadedFile[0],
        isPublic: true,
      };
    }

    if (isEditMode) {
      updateEntity({
        id,
        data: removeUndefinedFields(updatedFormData),
      });
    } else {
      if (updatedFormData.logo) {
        createEntity({ ...updatedFormData, logo: updatedFormData.logo });
      }
    }
  };

  const onDeleteRecord = () => {
    if (id) {
      deleteEntity(id);
      setDisplayDeleteDialog(false);
    }
  };

  const onCancelDelete = () => {
    setDisplayDeleteDialog(false);
  };

  const onClickDelete = () => {
    setDisplayDeleteDialog(true);
  };

  const onClickPreview = () => {
    setDisplayImagePreview(true);
  };

  const logo = useWatch({
    control,
    name: "logo",
  });

  return (
    <div className="mx-auto max-w-4xl">
      <form onSubmit={handleSubmit(onSubmit)} className="h-full">
        {isFetching ? (
          <EntityContentSkeleton />
        ) : (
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
                  <FieldLabel htmlFor="name">Entity Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="e.g. Petronas Bangi"
                    {...register("name")}
                  />
                  <FieldError errors={[errors.name]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="key">
                    Entity Key
                    <Tooltip>
                      <TooltipTrigger type="button">
                        <Info size={12} />
                      </TooltipTrigger>
                      <TooltipContent>
                        Entity unique identifier. Confirm with developers before
                        changing it.
                      </TooltipContent>
                    </Tooltip>
                  </FieldLabel>
                  <LockInput
                    id="entityKey"
                    placeholder="e.g. PETRONAS-BANGI"
                    defaultLock={isEditMode}
                    {...register("entityKey")}
                  />
                  <FieldError errors={[errors.entityKey]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Textarea
                    id="description"
                    placeholder="e.g. Petronas Bangi is a subsidiary of Petronas..."
                    {...register("description")}
                  />
                  <FieldError errors={[errors.description]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="url">Entity URL</FieldLabel>
                  <Input
                    id="url"
                    placeholder="e.g. https://digital-asset.com/logo.png"
                    {...register("url")}
                  />
                  <FieldError errors={[errors.url]} />
                </Field>

                <Field>
                  <FieldLabel htmlFor="logo">Logo</FieldLabel>
                  <Controller
                    name="logo"
                    control={control}
                    render={({ field }) => {
                      return (
                        <>
                          {!field.value && (
                            <Dropzone
                              inputId="logo"
                              accept="image/*"
                              multiple
                              onFilesSelect={(files) => {
                                field.onChange(files?.[0] ?? null);
                              }}
                            >
                              <Dropzone.Title>
                                Upload an entity logo
                              </Dropzone.Title>
                              <Dropzone.Description>
                                <span>or</span>
                                <Dropzone.Action>
                                  click to browse
                                </Dropzone.Action>
                                <span>(PNG, JPG, or WEBP up to 3MB)</span>
                              </Dropzone.Description>
                            </Dropzone>
                          )}

                          {field.value && (
                            <Dropzone.FileItem
                              file={
                                field.value instanceof File
                                  ? field.value
                                  : {
                                      fileName: field.value.fileName,
                                      fileSize: field.value.fileSize,
                                      fileExtension:
                                        MIME_TO_EXTENSION[
                                          field.value
                                            .mimeType as S3AllowedMimeType
                                        ],
                                      url: field.value.url,
                                      defaultImage: DefaultImage,
                                    }
                              }
                              onRemove={() => {
                                field.onChange(null);
                              }}
                              onClickImage={onClickPreview}
                            />
                          )}
                        </>
                      );
                    }}
                  />
                  <FieldError errors={[errors.logo]} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="status">Status</FieldLabel>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_LIST.map((status) => {
                            return (
                              <SelectItem
                                key={status.value}
                                value={status.value}
                              >
                                {status.label}
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError errors={[errors.status]} />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        )}
        <Container maxWidth="lg">
          <div className="flex flex-row items-center justify-end gap-4 p-4">
            {isEditMode && (
              <Button
                size="lg"
                type="button"
                variant="destructive"
                loading={isLoading}
                onClick={onClickDelete}
              >
                Delete Entity
              </Button>
            )}
            <Button size="lg" type="submit" loading={isLoading}>
              {pageTitle}
            </Button>
          </div>
        </Container>
      </form>
      <DeleteDialog
        onDelete={onDeleteRecord}
        onCancel={onCancelDelete}
        open={displayDeleteDialog}
      />
      <ImagePreview
        loading={false}
        open={displayImagePreview}
        onOpenChange={setDisplayImagePreview}
      >
        <ImagePreview.Content>
          <ImagePreview.Image
            src={
              logo instanceof File
                ? URL.createObjectURL(logo)
                : (logo?.url ?? "")
            }
            alt="Project Logo"
            className="object-contain w-full h-full"
          />
        </ImagePreview.Content>
      </ImagePreview>
    </div>
  );
};
