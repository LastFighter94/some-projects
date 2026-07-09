import { createFileRoute } from "@tanstack/react-router";
import { UserEditPage } from "@/pages/user-edit-page";

export const Route = createFileRoute("/_app/users_/edit")({
  component: UserEditPage,
  staticData: {
    breadcrumbs: [
      { label: "Пользователи", href: "/users" },
      { label: "Редактирование пользователя" },
    ],
  },
});
