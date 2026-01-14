import { useRef, useState, type ChangeEvent } from "react";
import type { FieldValues, UseControllerReturn } from "react-hook-form";
import ErrorMessage from "../ErrorMessage";
import clsx from "clsx";

type Props<T extends FieldValues = any> = {
  label: string;
  required: boolean;
  controller: UseControllerReturn<T>;
  clearError?: () => void;
};

function BoxInputFile<TFieldValues extends FieldValues = any>({
  controller,
  label,
  required,
  clearError,
}: Props<TFieldValues>) {
  // state value
  const [isPreview, setIsPreview] = useState<string[]>([]);

  // field
  const { field, fieldState } = controller;

  // ref input
  const refInput = useRef<HTMLInputElement>(null);

  // files watch
  const oldFiles: File[] = field.value ?? [];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    // get files
    const files = e.target.files;

    // cek files
    if (files) {
      const newFiles = Array.from(files);
      const updatedFiles = [...oldFiles, ...newFiles];

      field.onChange(updatedFiles);

      // set preview
      setIsPreview((prev) => [
        ...prev,
        ...Array.from(files).map((file) => file.name),
      ]);

      //   clear error
      clearError?.();
    }
  };

  return (
    <div className="w-full flex flex-col justify-start items-start">
      {/* label */}
      <label htmlFor="name" className="text-base relative">
        {label}{" "}
        <span className="text-sm">
          (Maksimal 5 Dokumen & per dokumen maksimal 4MB)
        </span>
        <span className="absolute -top-1 ml-1 text-primary-red">
          {required && "*"}
        </span>
      </label>

      <button
        type="button"
        onClick={() => {
          refInput.current?.click();
        }}
        className={clsx(
          "px-6 py-1 h-11 bg-primary-brown rounded-lg mt-2 relative focus-within:shadow-[0_4px_6px_0_rgba(0,0,0,0.1)] transition-all duration-300 ease-in-out hover:bg-primary-dark-brown gap-3",
          fieldState.error?.message && "border-primary-red"
        )}
      >
        {/* label */}
        <span className="text-sm text-white w-full h-full text-center">
          {label}
        </span>
        {/* input */}
        <input
          type="file"
          multiple
          ref={refInput}
          accept="application/pdf"
          hidden={true}
          onChange={handleChange}
        />
      </button>

      {/* list dokumen */}
      <div className="w-full flex flex-col justify-start items-start gap-1 mt-2">
        {isPreview.length > 0
          ? isPreview.map((item, index) => (
              <span className="text-sm" key={index}>
                {item}
              </span>
            ))
          : !fieldState.error?.message && (
              <span className="text-sm">Silahkan upload dokumen pendukung</span>
            )}
      </div>
      {/* error message */}
      <ErrorMessage errorMessage={fieldState.error?.message} />
    </div>
  );
}

export default BoxInputFile;
