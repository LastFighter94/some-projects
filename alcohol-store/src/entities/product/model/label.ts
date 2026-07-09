type LabelFromServer = {
  code?: string;
  name?: string;
  hint?: string;
  link?: string;
  priority?: number;
  file?: { [key: string]: string };
  colorText?: string;
  colorBackground?: string;
  location?: string;
  type?: string;
  percent?: number;
  inPickupStore?: boolean;
  shipToStore?: boolean;
};

export type LabelDto = LabelFromServer;
