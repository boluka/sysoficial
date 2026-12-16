import { Person } from "@/generated/prisma";
import { SucessAuth } from "../types/auth";

export interface FormProps<T> {
      person?: Person[] | undefined;
      onSave: (data: T) => void;
      cacheData: SucessAuth<T> | null;
      generateData?: boolean;
      readyData?: (b: boolean) => void
}