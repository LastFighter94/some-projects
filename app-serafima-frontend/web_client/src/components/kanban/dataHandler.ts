import { ProjectCard, ProjectCardTypes } from 'src/api/models';
import { formatDateString } from 'src/common/formatDate';
import progressJson from 'src/components/kanban/mock/progress.json';

export function getGatesName(id: number): string;
// eslint-disable-next-line no-redeclare
export function getGatesName(): Array<string>;
// eslint-disable-next-line no-redeclare
export function getGatesName(id?: number): string | Array<string> {
  const gateMap = [
    'ИПР',
    'Включение объектов в ПП',
    'ПИР',
    'Реализация',
    'Завершение',
  ];

  if (typeof id === 'number' && id >= 0 && id < gateMap.length) {
    return gateMap[id];
  }

  return gateMap;
}

function getGatesFullName(id: number): string {
  const gateMap = [
    'Предпроектная проработка (ИПР)',
    'Предпроектная проработка (Включение объектов в производственную программу)',
    'Проектно-изыскательские работы',
    'Реализация',
    'Завершение',
  ];
  return gateMap[id] ?? '';
}

function sumTasksForGate(cards: ProjectCard[], gateIdx: number) {
  const cardsForGate = cards?.filter(
    (el) => String(el.gate) === String(gateIdx + 1),
  );
  return cardsForGate?.reduce((acc, el) => acc + el.assignments_count, 0);
}

function sumMessagesForGate(cards: ProjectCard[], gateIdx: number) {
  const cardsForGate = cards?.filter(
    (el) => String(el.gate) === String(gateIdx + 1),
  );
  return cardsForGate?.reduce((acc, el) => acc + el.messages_count, 0);
}

export function normalizeGates(cards: ProjectCard[]) {
  const gates = getGatesName();
  return (
    gates?.map((el, idx) => ({
      name: el,
      full_name: getGatesFullName(idx),
      countTask: sumTasksForGate(cards, idx),
      countMessage: sumMessagesForGate(cards, idx),
    })) || []
  );
}

export function getSectionName(sectionKey: string) {
  const sectionNameMap = {
    well_pad: 'Кустовые площадки',
    oil_gas_pipeline: 'Нефтепроводы',
    storage_park: 'Парк УВС',
    BUOS: 'БУОС',
    PSP: 'ПСП',
  } as Record<ProjectCardTypes, string>;
  if (sectionKey in sectionNameMap) {
    return sectionNameMap[sectionKey as ProjectCardTypes];
  }
  return '';
}

export function countByCategory(
  cards: ProjectCard[] | undefined,
  category: ProjectCardTypes,
) {
  if (cards && category) {
    return (
      cards?.filter((card) => card.type === category && card.gate !== '6')
        ?.length || 0
    );
  }
  return 0;
}

export function filterCardByGate(
  cards: ProjectCard[] | undefined,
  category: ProjectCardTypes,
  gate: number,
): Array<ProjectCard> {
  return (
    cards?.filter(
      (card) => String(card.gate) === String(gate) && card.type === category,
    ) || []
  );
}

function getProgressFromMock(card: ProjectCard) {
  const progress =
    progressJson.find(
      (el) =>
        el.projectCode === card.project_code && el.mvzCode === card.mvz_code,
    ) ?? progressJson.find((el) => el.name === card.name);

  const getFloat = (value: string | number | null) =>
    !Number.isNaN(parseFloat(String(value))) ? parseFloat(String(value)) : 0;

  if (progress) {
    const sum =
      getFloat(progress?.fact1) +
      getFloat(progress?.fact2) +
      getFloat(progress?.fact3);
    return Math.round(sum / 3);
  }

  return 0;
}

const getInt = (value: string | number | null) =>
  !Number.isNaN(parseInt(String(value), 10)) ? parseInt(String(value), 10) : 0;

export function normalizeCards(card: ProjectCard) {
  const countTask = card.assignments_count || 0;
  const countMessage = card.messages_count || 0;

  const delta = getInt(card.plan_fact_days_delta);
  const classes = delta >= 30 ? 'attention-2' : delta > 1 ? 'info-2' : '';

  const progress = getProgressFromMock(card);

  return {
    ...card,
    datePlan: formatDateString(card.finished_plan),

    status: 'В процессе',
    countTask,
    countMessage,
    progress,
    delta,
    class: classes,
  };
}

export function extractKPNumber(text: string): number | null {
  if (!text.toLowerCase().includes('кустовая площадка №')) {
    return 0;
  }
  const match = text.match(/№\s*(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  return 0;
}

export function sortCards(a: ProjectCard, b: ProjectCard) {
  // Сравнение кустовых площадок по delta
  const deltaA = getInt(a.plan_fact_days_delta);
  const deltaB = getInt(b.plan_fact_days_delta);
  const importanceA = deltaA >= 30 ? 2 : deltaA > 1 ? 1 : 0;
  const importanceB = deltaB >= 30 ? 2 : deltaB > 1 ? 1 : 0;
  if (importanceA !== importanceB) {
    return importanceA > importanceB ? -1 : 1;
  }

  // Сравнение кустовых площадок по номеру
  const aN = extractKPNumber(a.name) ?? 0;
  const bN = extractKPNumber(b.name) ?? 0;
  if (aN !== bN) {
    return aN > bN ? 1 : -1;
  }

  // Простая сортировка по алфавиту
  return a.name > b.name ? 1 : -1;
}
