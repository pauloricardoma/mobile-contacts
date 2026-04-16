import { SchoolRepository } from "../repository/school.repository";
import { ICreateSchool, ISchool, IUpdateSchool } from "../types/school.model";

export class SchoolService {
  constructor(private readonly schoolRepository: SchoolRepository) {}

  async getAll(): Promise<ISchool[]> {
    return this.schoolRepository.getAll();
  }

  async getById(id: string): Promise<ISchool | null> {
    return this.schoolRepository.getById(id);
  }

  async create(data: ICreateSchool): Promise<ISchool> {
    return this.schoolRepository.create(data);
  }

  async update(id: string, data: IUpdateSchool): Promise<ISchool> {
    return this.schoolRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    return this.schoolRepository.delete(id);
  }
}
