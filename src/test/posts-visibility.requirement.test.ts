// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { PGlite } from "@electric-sql/pglite";
import { asUser, createUser, testDb } from "./db";

let db: PGlite;
let visitor: string;
beforeAll(async () => {
  db = await testDb();
  visitor = await createUser(db, "alex@example.test");
  await db.exec(`INSERT INTO public.posts (kind, title, text, active) VALUES
    ('blog', 'Published article', 'Published text', true),
    ('blog', 'Unpublished article', 'Private text', false),
    ('success', 'Published story', 'Published text', true),
    ('success', 'Unpublished story', 'Private text', false)`);
}, 60_000);
afterAll(async () => { await db?.close(); });

describe("Public visitors can read only published posts and stories", () => {
  it("A signed-out visitor can read published articles and stories", async () => {
    const result = await asUser(db, null, tx => tx.query("SELECT title FROM posts WHERE text IN ('Published text', 'Private text') ORDER BY title"));
    expect(result.rows).toEqual([{ title: "Published article" }, { title: "Published story" }]);
  });
  it("An ordinary signed-in visitor cannot read unpublished articles or stories", async () => {
    const result = await asUser(db, visitor, tx => tx.query("SELECT title FROM posts WHERE active = false"));
    expect(result.rows).toEqual([]);
  });
  it("A signed-out visitor cannot retrieve an unpublished article or story directly", async () => {
    const result = await asUser(db, null, tx => tx.query("SELECT text FROM posts WHERE title IN ('Unpublished article', 'Unpublished story')"));
    expect(result.rows).toEqual([]);
  });
  it("A visitor cannot publish an unpublished article", async () => {
    const result = await asUser(db, visitor, tx => tx.query("UPDATE posts SET active = true WHERE title = 'Unpublished article' RETURNING title"));
    expect(result.rows).toEqual([]);
    expect((await db.query("SELECT active FROM posts WHERE title = 'Unpublished article'")).rows).toEqual([{ active: false }]);
  });
});

describe("Only verified admins can read unpublished posts and stories", () => {
  it("The privileged admin reader can retrieve unpublished articles and stories", async () => {
    const result = await db.transaction(async tx => {
      await tx.exec("SET LOCAL ROLE service_role");
      return tx.query("SELECT title FROM posts WHERE active = false ORDER BY title");
    });
    expect(result.rows).toEqual([{ title: "Unpublished article" }, { title: "Unpublished story" }]);
  });
});
