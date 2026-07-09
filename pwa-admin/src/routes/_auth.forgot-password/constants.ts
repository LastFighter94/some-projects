export const ForgotPasswordStep = {
  EMAIL: "email",
  CODE: "code",
  PASSWORD: "password",
} as const;

export type ForgotPasswordStep =
  (typeof ForgotPasswordStep)[keyof typeof ForgotPasswordStep];

export const FORGOT_PASSWORD_STEP_CONFIG = {
  [ForgotPasswordStep.EMAIL]: {
    title: "Восстановление пароля",
    description: "Введите почту для восстановления пароля",
    buttonText: "Получить код",
  },
  [ForgotPasswordStep.CODE]: {
    title: "Введите код из почты",
    description: "Введите код из почты восстановления пароля",
    buttonText: "продолжить", // Почему-то с маленькой буквы, хотя все остальные с большой
  },
  [ForgotPasswordStep.PASSWORD]: {
    title: "Новый пароль",
    description: "Придумайте и введите новый пароль",
    buttonText: "Войти",
  },
};

export const FORGOT_PASSWORD_CODE_LENGTH = 6;
