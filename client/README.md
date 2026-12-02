## Installation And Usage

Inside the client folder -

```bash
npm install
```

and run

```bash
npm run dev
```

## Static allocation results

The frontend bundles the repository-root `alloc8.students.csv` directly with Vite.
Update that CSV and rebuild/redeploy the client to publish new allocation data.
The CSV must be included in the checkout used to build the client.

The final source is `Btech23 Kalam Hostel Room alloc8 list.xlsx`. From the repository
root, with Python `openpyxl` installed, regenerate the student, room and vacancy
exports using the confirmed conflict resolutions:

```bash
python3 data-gen/sync_final_allocations.py --duplicate-room 2301MC37=KalamD-618-btech23 --use-room-details --derive-occupancy --write
```

Omit `--write` to verify the exports against the workbook. Room Details takes
precedence over Room No, and occupancy is the actual number of assigned students.
Blank student rows describe vacancies; an assigned student takes precedence when
a room also appears in the workbook's vacant-room section. The original workbook
is preserved. See `data-gen/final-allocation-audit.md` for reconciliation findings.
The prebooking and retained-room planning files are historical inputs, not final
allocation exports. This command does not update a deployed database or website.

Microsoft sign-in identifies the student's roll number. After sign-in, students go
directly to `/success`; old booking, registration and SMP links redirect there too.
All visitors can open the frontend without a URL passcode. No Alloc8 backend, database, or
`VITE_SERVER_URL` is needed for this flow. Microsoft authentication still requires
the Azure client/tenant configuration and internet access.

Results use the CSV's name, room and occupancy. Roommates are other students with
the same room ID; blank occupancy is derived from the number of occupants in the
CSV. A room assignment is displayed even if the `allocated` flag is blank.
Missing students or room assignments show an unavailable message without a booking
redirect. PDF downloads use the same allocation data, rendered directly as PDF
text and shapes rather than a screenshot of the page. Both include the dated
amber verification strip and a green check. PDF generation times use IST.

The CSV is bundled into public frontend assets, so its contents are downloadable
by visitors. Client-side sign-in does not make those assets private.

Run allocation and PDF checks with `node --test src/lib/studentAllocations.test.mjs src/lib/allocationPdf.test.mjs`.
