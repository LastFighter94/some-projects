import { FormField } from "@/components/ui/field.tsx";
import { Input } from "@/components/ui/input.tsx";
import { cn } from "@/lib/utils.ts";
import { Eye, EyeOffIcon } from "lucide-react";
import { type ReactNode, useState } from "react";

interface PasswordInputProps extends React.ComponentProps<"input"> {
  id?: string;
  label?: string;
  labelClassName?: string;
  fieldClassName?: string;
  className?: string;
  rightContent?: ReactNode;
}

export function PasswordInput(props: PasswordInputProps) {
  const {
    id,
    label,
    labelClassName,
    fieldClassName,
    rightContent,
    ...inputProps
  } = props;
  const [isVisible, setIsVisible] = useState<boolean>(false);

  return (
    <FormField
      id={id}
      label={label}
      labelClassName={labelClassName}
      className={cn("gap-1", fieldClassName)}
      rightContent={rightContent}
    >
      <div className="relative">
        <Input
          id={id}
          type={isVisible ? "text" : "password"}
          placeholder="Пароль"
          {...inputProps}
          className={cn("pr-10 h-9", inputProps.className)}
        />

        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2  cursor-pointer"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? (
            <EyeOffIcon className="size-5" />
          ) : (
            <Eye className="size-5" />
          )}
        </button>
      </div>
    </FormField>
  );
}
