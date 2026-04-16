import { createServer, Model, Response } from "miragejs";
import { schoolSeeds, classSeeds } from "./data/seeds";

export function makeServer() {
  return createServer({
    models: {
      school: Model,
      class: Model,
    },

    seeds(server) {
      schoolSeeds.forEach((s) => server.create("school", s as any));
      classSeeds.forEach((c) => server.create("class", c as any));
    },

    routes() {
      this.namespace = "api";
      this.timing = 300;

      // --- Schools ---

      this.get("/schools", (schema) => {
        const schools = schema.all("school").models;
        const classes = schema.all("class").models;

        return schools.map((school: any) => ({
          ...school.attrs,
          classes: classes.filter((c: any) => c.attrs.schoolId === school.attrs.id).map((c: any) => c.attrs),
        }));
      });

      this.get("/schools/:id", (schema, request) => {
        const school = schema.find("school", request.params.id);
        if (!school) return new Response(404, {}, { error: "School not found" });

        const classes = schema.all("class").models
          .filter((c: any) => c.attrs.schoolId === request.params.id)
          .map((c: any) => c.attrs);

        return { ...school.attrs, classes };
      });

      this.post("/schools", (schema, request) => {
        const data = JSON.parse(request.requestBody);
        const now = new Date().toISOString();
        const id = String(Date.now());
        return schema.create("school", {
          id,
          ...data,
          createdAt: now,
          updatedAt: now,
        } as any).attrs;
      });

      this.patch("/schools/:id", (schema, request) => {
        const school = schema.find("school", request.params.id);
        if (!school) return new Response(404, {}, { error: "School not found" });

        const data = JSON.parse(request.requestBody);
        school.update({ ...data, updatedAt: new Date().toISOString() });
        return school.attrs;
      });

      this.delete("/schools/:id", (schema, request) => {
        const school = schema.find("school", request.params.id);
        if (!school) return new Response(404, {}, { error: "School not found" });

        // Delete associated classes
        schema.all("class").models
          .filter((c: any) => c.attrs.schoolId === request.params.id)
          .forEach((c: any) => c.destroy());

        school.destroy();
        return new Response(204);
      });

      // --- Classes ---

      this.get("/schools/:schoolId/classes", (schema, request) => {
        return schema.all("class").models
          .filter((c: any) => c.attrs.schoolId === request.params.schoolId)
          .map((c: any) => c.attrs);
      });

      this.post("/schools/:schoolId/classes", (schema, request) => {
        const data = JSON.parse(request.requestBody);
        const now = new Date().toISOString();
        const id = String(Date.now());
        return schema.create("class", {
          id,
          schoolId: request.params.schoolId,
          ...data,
          createdAt: now,
          updatedAt: now,
        } as any).attrs;
      });

      this.patch("/classes/:id", (schema, request) => {
        const cls = schema.find("class", request.params.id);
        if (!cls) return new Response(404, {}, { error: "Class not found" });

        const data = JSON.parse(request.requestBody);
        cls.update({ ...data, updatedAt: new Date().toISOString() });
        return cls.attrs;
      });

      this.delete("/classes/:id", (schema, request) => {
        const cls = schema.find("class", request.params.id);
        if (!cls) return new Response(404, {}, { error: "Class not found" });

        cls.destroy();
        return new Response(204);
      });
    },
  });
}
