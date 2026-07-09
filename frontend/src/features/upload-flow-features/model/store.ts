import { create } from "zustand";

type UploadState = {
  mainFiles: File[];
  additionalFiles: File[];

  // main
  setMainFiles: (files: File[]) => void;
  addMainFiles: (files: File[]) => void;
  removeMainFile: (index: number) => void;

  // additional
  addAdditionalFiles: (files: File[]) => void;
  removeAdditionalFile: (index: number) => void;

  reset: () => void;
};

export const useUploadStore = create<UploadState>((set) => ({
  mainFiles: [],
  additionalFiles: [],

  setMainFiles: (mainFiles) => set({ mainFiles }),

  addMainFiles: (files) => set((s) => ({ mainFiles: [...s.mainFiles, ...files] })),

  removeMainFile: (index) =>
    set((s) => ({
      mainFiles: s.mainFiles.filter((_, i) => i !== index),
    })),

  addAdditionalFiles: (files) =>
    set((s) => ({ additionalFiles: [...s.additionalFiles, ...files] })),

  removeAdditionalFile: (index) =>
    set((s) => ({
      additionalFiles: s.additionalFiles.filter((_, i) => i !== index),
    })),

  reset: () => set({ mainFiles: [], additionalFiles: [] }),
}));
