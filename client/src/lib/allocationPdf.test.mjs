import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createAllocationPdf, VERIFICATION_TEXT } from "./allocationPdf.mjs";
import { createStudentLookup, parseStudentsCsv } from "./studentAllocations.mjs";

const csv = readFileSync(new URL("../../../alloc8.students.csv", import.meta.url), "utf8");
const lookup = createStudentLookup(csv);

test("every final allocation fits an A4 PDF with searchable roll and verification text", () => {
  for (const student of parseStudentsCsv(csv)) {
    const pdf = createAllocationPdf(lookup(student.rollnum));
    assert.equal(pdf.getNumberOfPages(), 1, student.rollnum);
    const content = pdf.output();
    assert.ok(content.includes(`(${student.rollnum})`), student.rollnum);
    assert.ok(content.includes(VERIFICATION_TEXT));
  }
});

test("double-room PDF contains the roommate, logo and explicit IST generation time", () => {
  const pdf = createAllocationPdf(lookup("2301MC37"), {
    logo: new Uint8Array(readFileSync(new URL("../../public/gymkhana.jpg", import.meta.url))),
    generatedAt: new Date("2026-12-02T00:00:00Z"),
  });
  const content = pdf.output();
  assert.ok(content.includes("2301EE53 - Aman Raj Saurav"));
  assert.ok(content.includes("2 Dec 2026, 05:30:00 IST"));
  assert.ok(content.includes("/Subtype /Image"));
});
