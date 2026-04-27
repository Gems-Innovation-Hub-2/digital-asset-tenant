import { useState } from "react";

export const useDeleteModal = () => {
  const [selectedItem, setSelectedItem] = useState<string | string[] | null>(
    null,
  );

  const onCancel = () => {
    setSelectedItem(null);
  };

  return {
    selectedItem,
    setSelectedItem,
    onCancel,
  };
};
