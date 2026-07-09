export type ImageUrl = { url: string };

export type Params = Record<string, any>;
// export type Params = Record<string, any>[];

export type LabelInfo = {
  mainLabel: string | number;
  subLabel?: string;
};

export type Tab = {
  labelInfo: LabelInfo;
  value: string | number;
};

export type IconParam = {
  name: string;
  value: string;
  icon: string;
};

export type Extra = {
  id: number;
  name: string;
  price: number;
  description: string;
};

export type PriceExtra = Extra & {
  images?: ImageUrl[];
  extraType: number;
};

export type DictObj = {
  id: number;
  name: string;
};

export type OptionType = {
  label: string;
  value: string | number;
};
