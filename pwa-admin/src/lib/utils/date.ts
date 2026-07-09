import type { StatsChartInterval } from "@/api/stats/types.ts";
import type { ApiRangeParams } from "@/lib/api/types.ts";
import { PeriodValue } from "@/lib/constants/period.ts";
import { stringUtils } from "@/lib/utils/string.ts";

export const dateUtils = {
  /** Получаем из только дату без времени в формате ISO */
  format: function (date: Date): string {
    return date.toISOString().split("T")[0];
  },

  /** Получаем календарную дату без времени и привязки к часовым поясам в формате ISO */
  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  },

  /** Получаем из даты формата ISO "2026-05-01T00:00:00Z"
   * обычную нашу запись в виде строки "01.05.26" */
  ruFormat(date: string): string {
    return new Date(date).toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  },

  /** "18 апр. 2026" — для ячеек таблиц. */
  shortDate(iso: string | null | undefined): string {
    if (!iso) return "—";
    return new Date(iso).toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  },

  /** Получаем timestamp из даты формата "01.05.2026" */
  parseRuDate: function (value: string): number | null {
    const match = value.match(/^(\d{2})\.(\d{2})\.(\d{2}|\d{4})$/);

    if (!match) return null;

    const [, day, month, year] = match;

    const fullYear = year.length === 2 ? Number(`20${year}`) : Number(year);

    return new Date(fullYear, Number(month) - 1, Number(day)).getTime();
  },

  /** Получить необходимый период из фронтовых значений для query-параметров в АПИ */
  getRange(period: PeriodValue): ApiRangeParams {
    const from = new Date();
    const to = new Date();

    switch (period) {
      case PeriodValue.WEEK:
        /** Не -7 потому что бэк включает обе указанных даты в отчет */
        from.setDate(from.getDate() - 6);
        break;

      case PeriodValue.MONTH:
        from.setMonth(from.getMonth() - 1);
        break;

      case PeriodValue.TWO_MONTH:
        from.setMonth(from.getMonth() - 2);
        break;

      case PeriodValue.YEAR:
        from.setFullYear(from.getFullYear() - 1);
        break;
    }

    return {
      from: dateUtils.format(from),
      to: dateUtils.format(to),
    };
  },

  /** Выбираем что показываем по оси X, дни недели/числа/месяцы */
  getChartDateConfig: function (
    from: string,
    to: string,
  ): [StatsChartInterval, Intl.DateTimeFormatOptions] {
    const fromDate = new Date(from);
    const toDate = new Date(to);

    const diffDays = Math.ceil(
      (toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    /** До недели — показываем день недели */
    if (diffDays <= 7) {
      return [
        "day",
        {
          weekday: "short",
        },
      ];
    }

    /** До месяца — показываем каждый день */
    if (diffDays <= 30) {
      return [
        "day",
        {
          month: "short",
          day: "numeric",
        },
      ];
    }

    /** От месяца до двух месяцев — недели */
    if (diffDays <= 62) {
      return [
        "week",
        {
          month: "short",
          day: "numeric",
        },
      ];
    }

    /** Более двух месяцев — месяцы */
    return [
      "month",
      {
        month: "short",
      },
    ];
  },

  /** Получаем из ISO дат строку вида
   * "15 — 21 мая 2025" или "январь — июнь 2025" */
  getRangeLabel(range: ApiRangeParams): string {
    if (!range.from || !range.to) {
      return "";
    }

    const from = new Date(`${range.from}T00:00:00`);
    const to = new Date(`${range.to}T00:00:00`);

    const sameYear: boolean = from.getFullYear() === to.getFullYear();
    const sameMonth: boolean = sameYear && from.getMonth() === to.getMonth();

    const toMonth: string = stringUtils.capitalizeFirstLetter(
      to.toLocaleString("ru", {
        month: "long",
      }),
    );
    const fromMonth: string = stringUtils.capitalizeFirstLetter(
      from.toLocaleString("ru", {
        month: "long",
      }),
    );

    if (sameMonth) {
      return `${from.getDate()} — ${to.getDate()} ${toMonth} ${to.getFullYear()}`;
    }

    if (sameYear) {
      return `${fromMonth} — ${toMonth} ${to.getFullYear()}`;
    }

    return `${fromMonth} ${from.getFullYear()} — ${toMonth} ${to.getFullYear()}`;
  },
};
