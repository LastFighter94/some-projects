import type { Dispatch, SetStateAction } from "react";

export type StateSetter<T = string> = Dispatch<SetStateAction<T>>;
