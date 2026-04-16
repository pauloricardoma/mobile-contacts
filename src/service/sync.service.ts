import { SchoolRepository } from "../repository/school.repository";
import { ClassRepository } from "../repository/class.repository";

const API_BASE = "/api";

export class SyncService {
  constructor(
    private readonly schoolRepository: SchoolRepository,
    private readonly classRepository: ClassRepository,
  ) {}

  async syncAll(): Promise<void> {
    try {
      await this.pushLocalChanges();
      await this.pullRemoteData();
    } catch (error) {
      console.warn("Sync failed, will retry later:", error);
    }
  }

  private async pushLocalChanges(): Promise<void> {
    const unsyncedSchools = await this.schoolRepository.getUnsynced();
    for (const school of unsyncedSchools) {
      try {
        const response = await fetch(`${API_BASE}/schools/${school.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: school.name,
            address: school.address,
          }),
        });

        if (response.status === 404) {
          await fetch(`${API_BASE}/schools`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: school.id,
              name: school.name,
              address: school.address,
            }),
          });
        }

        await this.schoolRepository.markSynced(school.id);
      } catch {
        // skip, will retry next sync
      }
    }

    const unsyncedClasses = await this.classRepository.getUnsynced();
    for (const cls of unsyncedClasses) {
      try {
        const response = await fetch(`${API_BASE}/classes/${cls.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: cls.name,
            shift: cls.shift,
            schoolYear: cls.school_year,
          }),
        });

        if (response.status === 404) {
          await fetch(`${API_BASE}/schools/${cls.school_id}/classes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              id: cls.id,
              name: cls.name,
              shift: cls.shift,
              schoolYear: cls.school_year,
            }),
          });
        }

        await this.classRepository.markSynced(cls.id);
      } catch {
        // skip, will retry next sync
      }
    }
  }

  private async pullRemoteData(): Promise<void> {
    // Pull schools from remote and reconcile with local
    // In a real app this would merge remote changes into SQLite
    // For the mock server, the local DB is the source of truth
  }
}
