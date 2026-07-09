export interface ProductDataIcons {
  image: string;
}

export interface iProductDataRectangle {
  value: number;
  text: string;
  description?: string;
}

export interface IAttributeData {
  id?: number | undefined;
  code: string;
  name: string;
  value: string;
  icons?: ProductDataIcons[];
  image?: string;
  copyable?: boolean;
  icon?: boolean;
  rectangle?: iProductDataRectangle[];
}
