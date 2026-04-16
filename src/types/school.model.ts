import { IClass } from "./class.model";

export interface ISchool {
  id: string;
  name: string;
  address: string;
  classes: IClass[];
  createdAt: string;
  updatedAt: string;
}

export interface ICreateSchool {
  name: string;
  address: string;
}

export interface IUpdateSchool {
  name?: string;
  address?: string;
}
