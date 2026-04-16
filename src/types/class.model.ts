export enum ShiftEnum {
  MORNING = "morning",
  AFTERNOON = "afternoon",
  EVENING = "evening"
}

export interface IClass {
  id: string;
  schoolId: string;
  name: string;
  shift: ShiftEnum;
  schoolYear: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateClass {
  name: string;
  shift: ShiftEnum;
  schoolYear: number;
}

export interface IUpdateClass {
  name?: string;
  shift?: ShiftEnum;
  schoolYear?: number;
}
