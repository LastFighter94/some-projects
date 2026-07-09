import { themeQuartz } from "ag-grid-community";

export const pbnTheme = themeQuartz.withParams({
  /* Заголовок */
  headerBackgroundColor: "#fafafb",
  headerTextColor: "#0a0a0a",
  headerFontSize: 13,
  headerFontWeight: 600,

  /* Строки */
  rowHeight: 43,
  headerHeight: 48,
  backgroundColor: "#ffffff",
  oddRowBackgroundColor: "#ffffff",
  rowHoverColor: "color-mix(in srgb, #ffffff, #3b82f6 12%)",
  selectedRowBackgroundColor: "color-mix(in srgb, #ffffff, #2563eb 18%)",

  /* Границы */
  borderColor: "rgba(0,0,0,0.12)",
  rowBorder: true,
  columnBorder: false,

  /* Чекбоксы */
  checkboxUncheckedBackgroundColor: "#ffffff",
  checkboxUncheckedBorderColor: "#9ca3af",
  checkboxCheckedBackgroundColor: "#2563eb",
  checkboxCheckedBorderColor: "#2563eb",
  checkboxIndeterminateBorderColor: "#2563eb",
  checkboxIndeterminateBackgroundColor: "#2563eb",

  /* Шрифт */
  fontFamily: "inherit",
  fontSize: 13,

  /* Скругление */
  wrapperBorderRadius: 10,
  borderRadius: 4,
});
