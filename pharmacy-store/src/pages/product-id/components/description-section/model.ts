export enum DescriptionSectionEventNames {
  OPEN_CERTIFICATE = 'openCertificate',
}
export interface DescriptionSectionEvents {
  (e: 'openCertificate', index: number): void;
}
