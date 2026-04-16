import { DatabaseSQLite } from "../data/database";
import { ClassRepository } from "../repository/class.repository";
import { SchoolRepository } from "../repository/school.repository";
import { ClassService } from "../service/school-details.service";
import { SchoolService } from "../service/schools.service";
import { SyncService } from "../service/sync.service";

const db = new DatabaseSQLite();

const schoolRepository = new SchoolRepository(db);
const classRepository = new ClassRepository(db);

const schoolService = new SchoolService(schoolRepository);
const classService = new ClassService(classRepository);
const syncService = new SyncService(schoolRepository, classRepository);

export { schoolService, classService, syncService };
