export const getUserFullName = ({
  first_name: firstName,
  last_name: lastName,
  patronymic,
}: {
  first_name?: string;
  last_name?: string;
  patronymic?: string;
}) =>
  [lastName, firstName, patronymic]
    .filter((item) => Boolean(item))
    .map((item) => item?.trim())
    .join(' ');
