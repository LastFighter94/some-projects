interface AlphabetFromServer {
  id?: string;
  name: string;
  url?: string;
  prefix?: string;
}
type NsiDto = AlphabetFromServer;
export type ServerAlphabetResponse = NsiDto[];
