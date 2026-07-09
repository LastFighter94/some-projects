import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field.tsx";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { PasswordInput } from "@/components/ui/password-input";
import { routes } from "@/lib/constants/routes.ts";
import type { StateSetter } from "@/lib/types/common.ts";
import {
  FORGOT_PASSWORD_CODE_LENGTH,
  ForgotPasswordStep,
} from "@/routes/_auth.forgot-password/constants.ts";
import { useForgotPassword } from "@/routes/_auth.forgot-password/use-forgot-password.ts";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";

const buttonClass =
  "w-full h-9 rounded-[10px] py-2 px-4 leading-5 text-sm text-primary-foreground font-medium tracking-normal";

export function ForgotPasswordPage() {
  const {
    step,
    email,
    setEmail,
    code,
    setCode,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    isLoading,
    currentStep,
  } = useForgotPassword();
  const isCodeStep: boolean = step === ForgotPasswordStep.CODE;

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        void currentStep.onSubmit();
      }}
    >
      <div className="flex flex-col gap-2">
        <h2 className="leading-8 font-semibold text-2xl max-lg:text-[20px] tracking-normal text-center">
          {currentStep.title}
        </h2>
        <p className="text-sm text-muted-foreground leading-5 text-center">
          {currentStep.description}
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          <CircleAlert className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {step === ForgotPasswordStep.EMAIL && (
        <Field>
          <FieldLabel className="transform-none" htmlFor="forgot-email">
            Email
          </FieldLabel>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            placeholder="test@test.test"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </Field>
      )}
      {isCodeStep && <CodeStep email={email} code={code} setCode={setCode} />}
      {step === ForgotPasswordStep.PASSWORD && (
        <PasswordStep
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
        />
      )}

      <Button
        className={buttonClass}
        type="submit"
        disabled={
          (isCodeStep && code.length < FORGOT_PASSWORD_CODE_LENGTH) || isLoading
        }
      >
        {isLoading ? "Ожидание..." : currentStep.buttonText}
      </Button>

      <div className="mt-2 flex items-center gap-1 justify-end text-sm text-muted-foreground">
        Вспомнили пароль?{" "}
        <Link to={routes.auth.login} className="font-normal text-foreground">
          Войти
        </Link>
      </div>
    </form>
  );
}

function CodeStep({
  email,
  code,
  setCode,
}: {
  email: string;
  code: string;
  setCode: StateSetter;
}) {
  const slots = Array(FORGOT_PASSWORD_CODE_LENGTH).fill(null);

  return (
    <Field>
      <FieldLabel className="transform-none">Код</FieldLabel>
      <InputOTP
        maxLength={FORGOT_PASSWORD_CODE_LENGTH}
        value={code}
        onChange={setCode}
      >
        <InputOTPGroup>
          {slots.map((_, index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p className="text-sm text-[#737373] leading-5">
        Введите код из почты {email || "восстановления пароля"}
      </p>
    </Field>
  );
}

function PasswordStep({
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
}: {
  password: string;
  setPassword: StateSetter;
  confirmPassword: string;
  setConfirmPassword: StateSetter;
}) {
  return (
    <>
      <PasswordInput
        required
        fieldClassName="gap-3"
        id="new-password"
        label="Введите новый пароль"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <PasswordInput
        required
        fieldClassName="gap-3"
        id="confirm-password"
        label="Повторите новый пароль"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
      />
    </>
  );
}
