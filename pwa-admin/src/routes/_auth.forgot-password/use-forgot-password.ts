import apiUtils from "@/lib/api/utils.ts";
import { routes } from "@/lib/constants/routes.ts";
import {
  useAuthForgotPassword,
  useAuthResetPassword,
  useAuthResetPasswordCode,
} from "@/store/auth/selectors.ts";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import {
  FORGOT_PASSWORD_CODE_LENGTH,
  FORGOT_PASSWORD_STEP_CONFIG,
  ForgotPasswordStep,
} from "./constants.ts";

export function useForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<ForgotPasswordStep>(
    ForgotPasswordStep.EMAIL,
  );
  const [email, setEmail] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const resetPasswordCode = useAuthResetPasswordCode();
  const forgotPassword = useAuthForgotPassword();
  const resetPassword = useAuthResetPassword();

  const handleSubmitCode = useCallback(async () => {
    void apiUtils.call(
      async () => {
        /** TODO Temp dev solution, while we saving valid code in store */
        if (code.trim() !== resetPasswordCode) {
          throw new Error();
        }

        setStep(ForgotPasswordStep.PASSWORD);
      },
      {
        errorText: "Указан неверный код",
        setError,
        setIsLoading,
      },
    );
  }, [code, resetPasswordCode]);

  async function handleGetCode() {
    void apiUtils.call(
      async () => {
        await forgotPassword(email);
        setStep(ForgotPasswordStep.CODE);
      },
      {
        errorText: "Не удалось получить код на указанный email",
        setError,
        setIsLoading,
      },
    );
  }

  async function handleSubmitPassword() {
    if (password.trim() !== confirmPassword.trim()) {
      return setError("Пароли не совпадают");
    }

    void apiUtils.call(
      async () => {
        await resetPassword({
          email,
          code: code.trim(),
          new_password: password.trim(),
        });
        navigate({ to: routes.auth.login });
      },
      {
        successText: "Новый пароль успешно установлен",
        errorText: "Не удалось установить новый пароль",
        setError,
        setIsLoading,
      },
    );
  }

  useEffect(() => {
    /** Auto submit if fulfill the code */
    if (code.length === FORGOT_PASSWORD_CODE_LENGTH) {
      void handleSubmitCode();
    }
  }, [code, handleSubmitCode]);

  const submitHandlers = {
    [ForgotPasswordStep.EMAIL]: handleGetCode,
    [ForgotPasswordStep.CODE]: handleSubmitCode,
    [ForgotPasswordStep.PASSWORD]: handleSubmitPassword,
  };
  const currentStep = {
    ...FORGOT_PASSWORD_STEP_CONFIG[step],
    onSubmit: submitHandlers[step],
  };

  return {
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
  };
}
