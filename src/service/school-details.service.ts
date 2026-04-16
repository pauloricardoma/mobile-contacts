import { ClassRepository } from "../repository/class.repository";
import { IClass, ICreateClass, IUpdateClass } from "../types/class.model";

export class ClassService {
  constructor(private readonly classRepository: ClassRepository) {}

  async getBySchoolId(schoolId: string): Promise<IClass[]> {
    return this.classRepository.getBySchoolId(schoolId);
  }

  async create(schoolId: string, data: ICreateClass): Promise<IClass> {
    return this.classRepository.create(schoolId, data);
  }

  async update(id: string, data: IUpdateClass): Promise<IClass> {
    return this.classRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    return this.classRepository.delete(id);
  }
}
