"""Reconcile the final workbook with the student, room and vacancy CSV exports.

Requires openpyxl. Defaults to checking; --write updates the exports.
Conflicting source fields require explicit options rather than silent guesses.
"""

import argparse
import csv
from collections import defaultdict
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]


def read_csv(name):
    with (ROOT / name).open(newline="") as source:
        reader = csv.DictReader(source)
        return reader.fieldnames, list(reader)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workbook", type=Path, default=ROOT / "Btech23 Kalam Hostel Room alloc8 list.xlsx")
    parser.add_argument("--duplicate-room", action="append", default=[], metavar="ROLL=ROOM")
    parser.add_argument("--use-room-details", action="store_true")
    parser.add_argument("--derive-occupancy", action="store_true")
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    resolutions = dict(value.upper().split("=", 1) for value in args.duplicate_room)
    sheet = openpyxl.load_workbook(args.workbook, read_only=True, data_only=True).active
    values = iter(sheet.values)
    assert tuple(next(values)) == ("Roll Number", "Name", "Room Details", "Hostel", "Room No", "occupancy", "gender", "batch"), "Unexpected workbook columns"
    students_by_roll = defaultdict(list)
    room_metadata = {}
    for row_number, row in enumerate(values, 2):
        if not any(value is not None for value in row):
            continue
        roll, name, room, hostel, number, occupancy, gender, batch = row
        assert room, f"Row {row_number}: missing room"
        room = room.strip()
        block, canonical_number, canonical_batch = room.split("-")
        assert block in ("KalamB", "KalamC", "KalamD") and canonical_batch == "btech23", f"Unexpected room {room}"
        assert len(canonical_number) == 3 and canonical_number.isdigit(), f"Invalid room number {room}"
        if number is not None and str(number).zfill(3) != canonical_number:
            assert args.use_room_details, f"Row {row_number}: Room Details and Room No conflict; resolve with --use-room-details"
        room_metadata[room] = dict(hostel=hostel or "Kalam", gender=gender or "male", floor=canonical_number[0], roomNum=canonical_number, batch=batch or canonical_batch)
        if roll is None and name is None:
            continue  # Vacant-room rows are not student records.
        assert roll and name and hostel and gender and batch, f"Row {row_number}: incomplete student"
        students_by_roll[str(roll).strip().upper()].append(dict(
            rollnum=str(roll).strip().upper(), name=name.strip(), allocated="true",
            room=room, hostel=hostel, roomnum=canonical_number,
            occupancy=str(occupancy or ""), gender=gender, batch=batch,
        ))
    selected = {}
    for roll, candidates in students_by_roll.items():
        if len(candidates) > 1:
            assert roll in resolutions, f"Duplicate {roll}: {[s['room'] for s in candidates]}; resolve with --duplicate-room"
            candidates = [s for s in candidates if s["room"].upper() == resolutions[roll]]
        assert len(candidates) == 1, f"Invalid resolution for {roll}"
        selected[roll] = candidates[0]
    assert resolutions.keys() <= students_by_roll.keys(), "Resolution references an unknown student"
    occupants = defaultdict(list)
    for student in selected.values():
        occupants[student["room"]].append(student)
    for room, students in occupants.items():
        assert len(students) <= 2, f"{room}: more than two assigned students"
        for student in students:
            count = str(len(students))
            assert args.derive_occupancy or student["occupancy"] == count, f"{room}: occupancy conflicts with student count; resolve with --derive-occupancy"
            student["occupancy"] = count

    student_fields, old_students = read_csv("alloc8.students.csv")
    old_by_roll = {s["rollnum"].upper(): s for s in old_students}
    # Preserve identities and historical booking timestamps, never invent them.
    students = [{**old_by_roll.get(roll, {key: "" for key in student_fields}), **student} for roll, student in selected.items()]
    students.extend(s for s in old_students if s["rollnum"].upper() not in selected and not (s["room"].startswith("Kalam") and s["room"].endswith("-btech23")))
    assert len({s["rollnum"].upper() for s in students}) == len(students), "Duplicate exported student"
    room_fields, old_rooms = read_csv("alloc8.rooms.csv")
    old_by_room = {r["roomId"]: r for r in old_rooms}
    for room, old in old_by_room.items():
        if room.startswith("Kalam") and room.endswith("-btech23"):
            room_metadata.setdefault(room, {key: old[key] for key in ("hostel", "gender", "floor", "roomNum", "batch")})
    max_occupants = max(map(len, occupants.values()))
    room_fields = [key for key in room_fields if not key.startswith("students[")]
    position = room_fields.index("roommateCode")
    room_fields[position:position] = [f"students[{i}]" for i in range(max_occupants)]
    rooms = []
    for room, metadata in sorted(room_metadata.items()):
        old = old_by_room.get(room, {})
        roster = occupants[room]
        record = {key: old.get(key, "") for key in room_fields}
        record.update(metadata, roomId=room, capacity=str(max(int(old.get("capacity", 1)), len(roster))), numFilled=str(len(roster)), roommateCode="", codeGeneratedAt="")
        for i in range(max_occupants):
            record[f"students[{i}]"] = f"{roster[i]['rollnum']} - {roster[i]['name']}" if i < len(roster) else ""
        rooms.append(record)
    rooms.extend(r for r in old_rooms if r["roomId"] not in room_metadata)
    exports = [("alloc8.students.csv", student_fields, students), ("alloc8.rooms.csv", room_fields, rooms)]
    for name in ("empty_rooms.csv", "data-gen/empty_rooms.csv"):
        fields, _ = read_csv(name)
        exports.append((name, fields, [{key: room.get(key, "") for key in fields} for room in rooms if room["numFilled"] == "0"]))
    for name, fields, records in exports:
        if args.write:
            with (ROOT / name).open("w", newline="") as target:
                writer = csv.DictWriter(target, fieldnames=fields, lineterminator="\n")
                writer.writeheader()
                writer.writerows(records)
        else:
            actual_fields, actual_records = read_csv(name)
            assert fields == actual_fields and records == actual_records, f"{name} differs from final workbook; run with --write"
    print(f"{'Updated' if args.write else 'Verified'} {len(selected)} final students, {len(room_metadata)} rooms and both vacancy exports.")


if __name__ == "__main__":
    main()
