import { describe, expect, it } from "vitest";
import { createDemoData } from "@/lib/demo-data";
import { parseApplication } from "@/lib/data/application-validation";
import { parseModuleRecord } from "@/lib/data/module-validation";

describe("synthetic demo records", () => {
  it("does not attach personal recruiter or LinkedIn profiles to demo records", () => {
    const demo = createDemoData();
    for (const application of demo.applications) {
      expect(application.recruiterContact).toMatch(/^(?:Demo Recruiter \d+)?$/);
      expect(parseApplication(application, { requireDatabaseId: false })).not.toBeNull();
    }
    for (const contact of demo.contacts) {
      expect(contact.name).toMatch(/^Demo Contact \d+$/);
      expect(contact.linkedInUrl).toBe("");
      expect(parseModuleRecord("contacts", contact, { requireDatabaseId: false })).not.toBeNull();
    }
  });
});
