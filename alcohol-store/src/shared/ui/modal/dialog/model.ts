export interface FullscreenOptions {
  mobile?: boolean;
  tablet?: boolean;
}

export enum ModalDialogOffset {
  none = 'none',
  medium = 'medium',
}

export const defaultFullscreenOptions = {
  mobile: false,
  tablet: false,
};

export enum ModalDialogViews {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  ORDER_CANCEL = 'order-cancel',
  TERTIARY = 'tertiary',
}
