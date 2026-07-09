export interface IAdditionalMember {
  name: string;
  position: string;
  side: string;
}

export interface IMasterReport {
  id: number;
  download_link: string;
  file_name: string;
  open_cloud_link: string;
  registration_number: string;
  additional_members: IAdditionalMember[];
}

export interface IPostMasterReport {
  monitoring_version: string;
  cluster_id: number;
  registration_number: string;
  additional_members: IAdditionalMember[];
}
