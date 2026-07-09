import { useMainStore } from 'src/stores/mainStore';
import dayjs from 'dayjs';

export function generateMeta(prevId?: number) {
  const mainStore = useMainStore();
  const user = mainStore.getUserInfo;
  if (!user) {
    return null;
  }

  const { login } = user;
  const name = `${user.last_name} ${user.first_name} ${user.patronymic}`;
  const email = user.email || user.work_email;
  const id = (prevId || 0) + 1;
  return {
    updated_at: dayjs().unix().toString(),
    updated_by: name,
    login,
    email,
    id,
  };
}
