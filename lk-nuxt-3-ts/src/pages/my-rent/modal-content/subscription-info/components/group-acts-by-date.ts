import { type Act, type Subscription } from '~/entities/subscription/model';

export function groupActsByDate(subscription: Subscription) {
  const groups: Record<string, Act[]> = {};

  const allActs = [
    ...(subscription?.acts?.acts || []),
    ...(subscription?.acts?.delivery || []),
  ].filter((i) => i?.managerSignature !== '');

  allActs.forEach((act) => {
    const timestamp = act.clientSignedDate || act.docDate;
    if (!timestamp) return;

    const date = new Date(timestamp * 1000).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    if (!groups[date]) groups[date] = [];
    groups[date].push(act);
  });

  Object.keys(groups).forEach((date) => {
    groups[date].sort((a, b) => {
      if (a.managerSignature && !b.managerSignature) return -1;
      if (!a.managerSignature && b.managerSignature) return 1;
      return 0;
    });
  });

  return groups;
}
