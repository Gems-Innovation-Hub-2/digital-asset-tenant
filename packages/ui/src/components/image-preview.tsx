import * as React from "react";
import { Dialog, DialogContent, DialogTrigger } from "./dialog";
import { cn } from "../lib/utils";

interface ImagePreviewContextValue {
  loading?: boolean;
}

const ImagePreviewContext =
  React.createContext<ImagePreviewContextValue | null>(null);

const useImagePreview = () => {
  const ctx = React.useContext(ImagePreviewContext);
  if (!ctx) {
    throw new Error(
      "ImagePreview components must be used within <ImagePreview />",
    );
  }
  return ctx;
};

interface ImagePreviewProps {
  children: React.ReactNode;
  loading?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function ImagePreview(props: ImagePreviewProps) {
  const { children, loading = false, ...restProps } = props;
  return (
    <ImagePreviewContext.Provider value={{ loading }}>
      <Dialog {...restProps}>{children}</Dialog>
    </ImagePreviewContext.Provider>
  );
}

ImagePreview.Trigger = function ImagePreviewTrigger({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DialogTrigger>{children}</DialogTrigger>;
};

ImagePreview.Content = function ImagePreviewContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogContent>) {
  return (
    <DialogContent
      {...props}
      className={cn(
        "border-0 bg-black/90 p-0 flex justify-center items-center",
        className,
      )}
    >
      <div className="relative w-full h-full flex justify-center items-center">
        {children}
      </div>
    </DialogContent>
  );
};

interface ImagePreviewImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

ImagePreview.Image = function ImagePreviewImage({
  className,
  wrapperClassName,
  ...props
}: ImagePreviewImageProps) {
  const { loading } = useImagePreview();

  return (
    <div
      className={cn(
        "relative flex justify-center items-center w-full h-full",
        wrapperClassName,
      )}
    >
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40">
          <ImagePreview.Loading />
        </div>
      )}

      <img
        {...props}
        className={cn(
          "max-w-full max-h-[90vh] object-contain select-none",
          className,
        )}
      />
    </div>
  );
};

ImagePreview.Loading = function ImagePreviewLoading() {
  return (
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/30 border-t-white" />
  );
};

export { ImagePreview };
