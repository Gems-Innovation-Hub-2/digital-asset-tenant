import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./alert-dialog";

type DeleteDialogProps = {
  onDelete: () => void;
  onCancel: () => void;
  open: boolean;
  title?: string;
  description?: string;
  cancelButtonText?: string;
  deleteButtonText?: string;
};

export const DeleteDialog = ({
  onDelete,
  onCancel,
  title = "Are you absolutely sure?",
  description = "This action cannot be undone. This will permanently delete the record from database.",
  cancelButtonText = "Cancel",
  deleteButtonText = "Confirm",
  open,
}: DeleteDialogProps) => {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel type="button" onClick={onCancel}>
            {cancelButtonText}
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive hover:bg-destructive/90"
            type="button"
            onClick={onDelete}
          >
            {deleteButtonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
