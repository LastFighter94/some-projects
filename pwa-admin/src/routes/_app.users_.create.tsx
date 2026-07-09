import { createFileRoute } from "@tanstack/react-router";
import { UserCreatePage } from "@/pages/user-create-page";

export const Route = createFileRoute("/_app/users_/create")({
  component: UserCreatePage,
  staticData: {
    breadcrumbs: [
      { label: "Пользователи", href: "/users" },
      { label: "Создание пользователя" },
    ],
  },
});
