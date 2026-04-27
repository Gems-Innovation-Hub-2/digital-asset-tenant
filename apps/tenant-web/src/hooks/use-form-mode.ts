import { useParams, useSearch } from "@tanstack/react-router";

export const useFormMode = () => {
  const params = useParams({ strict: false });
  const search = useSearch({ strict: false });

  if ("id" in params && !!params.id && search.duplicate === "true") {
    return {
      isCreateMode: false,
      isDuplicateMode: true,
      isEditMode: false,
      id: params.id,
    } as const;
  }

  if ("id" in params && !!params.id) {
    return {
      isCreateMode: false,
      isDuplicateMode: false,
      isEditMode: true,
      id: params.id,
    } as const;
  }

  return {
    isCreateMode: true,
    isDuplicateMode: false,
    isEditMode: false,
    id: null,
  } as const;
};
