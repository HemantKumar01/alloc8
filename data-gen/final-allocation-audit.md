# Final allocation audit

Source: `Btech23 Kalam Hostel Room alloc8 list.xlsx` (source workbook unchanged).

## Reconciliation

- 538 unique students in 489 occupied rooms: 440 single and 49 double. No room has more than two occupants.
- 19 students added, 36 existing students moved, and 2301MC44 (Sunny Raju Nitnaware) removed because he is absent from the final source.
- 2301MC37 is assigned to KalamD-618, as confirmed. His duplicate KalamB-619 entry is discarded. The final row names him Satvik GLY.
- The six conflicting Room No values are derived from Room Details, as confirmed: 2301MC61 → 002, 2301ME19 → 003, 2302MT08 → 004, 2301CT22 → 005, 2301CE64 → 006, 2301CT16 → 007 (all KalamD).
- The source labels the 98 students in double rooms with occupancy 1. Exported occupancy is corrected to 2 for those students.
- KalamD-717 (2301ME22) and KalamD-722 (2301AI25) appear in both occupied and vacant source rows. Their student assignments take precedence, so neither is exported as vacant.
- Three lowercase roll numbers are normalized to uppercase for consistent lookup: 2301CS91, 2301AI07, 2301AI56.
- Existing IDs and booking timestamps are preserved. New entries have blank IDs/timestamps rather than fabricated database identifiers or booking times.
- The room export contains 512 rooms, including 23 vacancies. Both vacancy CSVs are regenerated from that roster. Obsolete roommate booking codes are cleared.
- Historical prebooking, retained-room and room-selection configuration files are not final allocation rosters and remain unchanged.

## Double rooms

| Room | Students |
|---|---|
| KalamB-307 | 2301EE46 — Manu; 2301EE05 — Akash Ijju |
| KalamB-709 | 2301CS91 — Devendra chand; 2301CS10 — Ashutosh Kanojia |
| KalamC-112 | 2301MM32 — Diptanshu Saurav; 2301CS18 — Harshit |
| KalamC-120 | 2301EE02 — Abhinandan Pandey; 2301EE42 — Mayank Manas |
| KalamC-204 | 2301CB05 — Anshul Rathour; 2302MT03 — Shourya |
| KalamC-206 | 2303ME02 — Abhimanyu Kumar; 2301ME15 — Dev Kumar |
| KalamC-210 | 2301AI40 — Atul Raj Chaudhary; 2301AI39 — Himanshu Kumar |
| KalamC-216 | 2302MC03 — Chirag Rana; 2302MC10 — P. Veda Laxman |
| KalamC-217 | 2302MC07 — Rishit Dutta; 2301CS57 — Suman Kumar |
| KalamC-221 | 2301CS23 — Keshav; 2301AI21 — Shobhit |
| KalamC-311 | 2301CS77 — Chaitanya Saagar; 2301EE25 — Saubhagya |
| KalamC-319 | 2301MC58 — Aditya Aryan; 2301EC07 — Arpit |
| KalamC-410 | 2301AI48 — Abhay Pratap Singh; 2301CE02 — Akshat Kumar Singh |
| KalamC-504 | 2301ME37 — Piyush Jatoliya; 2301ME23 — Jatin |
| KalamC-603 | 2301CS04 — Aman Kumar Gupta; 2301CS51 — Shivam Singh |
| KalamC-605 | 2301AI51 — Advait Deshmukh; 2301AI57 — Aditya Mehrotra |
| KalamC-608 | 2301MM11 — Nishanth Kumar; 2302CS03 — Nikhil Somara |
| KalamC-609 | 2301CS03 — Abhinav Reddy Sudini; 2301CS21 — Hemanth Gupta |
| KalamC-610 | 2301CS52 — Shreyas Jaiswal; 2301CS08 — Arnav Raddy |
| KalamC-614 | 2301CS92 — Chirag Ashish Agrawal; 2301CS95 — Siddharth Anand |
| KalamC-617 | 2301CS53 — Sreyas Kotha; 2301CS02 — Aayush Sheth |
| KalamC-720 | 2303ME04 — Chiranjeeb Debata; 2301CB04 — Amit Kumat |
| KalamD-033 | 2301AI53 — Akshat Jha; 2301CE10 — Garvit Nahata |
| KalamD-035 | 2301EC26 — Shaswat Suman; 2301ME13 — Chaitanya Jha |
| KalamD-036 | 2301ME04 — Aditya Satpute; 2301ME80 — Vinay Khedkar |
| KalamD-104 | 2301EC56 — Saksham Srivastava; 2301EC60 — Aakarsh Sinha |
| KalamD-113 | 2301CB46 — Shivank Goyal; 2301CB63 — Bhuvesh Nahata |
| KalamD-116 | 2301EC28 — PALUCHANI SIVA DHANUSH REDDY; 2301EC50 — Korak Basu |
| KalamD-209 | 2302CM09 — Sai Suhas billa; 2301EC43 — Prudvi karthik |
| KalamD-215 | 2301EE17 — Mohith Annadatha; 2301ME39 — Praveen Vandrasi |
| KalamD-219 | 2301AI09 — Dundi Kuladeepeswar Mallela; 2301MC14 — Lakshmi Narasimham Talluri |
| KalamD-222 | 2301AI26 — Suryawanshi Sujal Balu; 2301AI29 — Pitta Tanuj |
| KalamD-304 | 2301EC55 — Raqeeb Ansari; 2301EE44 — Abhinav |
| KalamD-305 | 2302MC12 — Yagyesh; 2301EE01 — Aarav |
| KalamD-307 | 2301EE59 — Deveshsingh Kuldeepsingh Tomar; 2301CT10 — Eshu |
| KalamD-308 | 2301PH05 — Angaanba Ningthoujam; 2301EE60 — Ritesh Dhanda |
| KalamD-315 | 2301PH18 — Yashraj Singh Thakur; 2301PH21 — Neerati Pranay |
| KalamD-328 | 2301AI18 — Rahul Jilowa; 2301AI07 — Daksh Maan |
| KalamD-401 | 2301CS09 — Aryan Phad; 2301CS05 — Anish Raghashetty |
| KalamD-421 | 2301AI31 — Tejeshwar Singh Minhas; 2301AI02 — Anshurup gupta |
| KalamD-525 | 2301CE52 — Aman Kumar; 2301EC51 — Mayank Jha |
| KalamD-615 | 2301CS26 — Krishna Gupta; 2301CS63 — Vivek Kumar |
| KalamD-618 | 2301MC37 — Satvik GLY; 2301EE53 — Aman Raj Saurav |
| KalamD-701 | 2303ME11 — Boddu Lalith Shiva Ramu; 2301EC57 — Praneeth Sagar Gopu |
| KalamD-715 | 2301AI56 — Sparsh Rastogi; 2301AI12 — Kommana Gowtham |
| KalamD-716 | 2301CS01 — Aarsh Sanghavi; 2301PH13 — Nived Krishna M |
| KalamD-718 | 2301EE49 — Dhirendra Pratap Singh; 2301AI50 — Abhinav Kumar |
| KalamD-728 | 2301CS54 — Srichetan Reddy Gangireddy; 2301AI08 — Dheeraj Banavath |
| KalamD-730 | 2301EC21 — B Puneeth Reddy; 2301EC25 — Shaswat Pandey |
