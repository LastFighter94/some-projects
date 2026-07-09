interface IInstructionData {
  id: number;
  text: string;
}

export const instructionData: IInstructionData[] = [
  { id: 0, text: 'В шейкере со льдом взболтайте водку и сок' },
  {
    id: 1,
    text: 'Перелейте через стрейнер содержимое шейкера в коллинз или хайбол со льдом',
  },
  { id: 2, text: 'Долейте Гальяно' },
  { id: 3, text: 'Украсьте долькой апельсина' },
];
