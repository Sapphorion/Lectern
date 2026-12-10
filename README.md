# Lectern

A planning and attendance app for university lecturers. Plan lectures from your module outlines and timetable, keep an academic calendar and diary, make lecture notes, tests and slides, and take attendance with student cards. Works offline once it has been opened once.

Lectern started as a copy of Teacher’s Desk (lecturer edition) with Roll Call built in. It is now a separate app with its own storage, its own offline cache and its own Google sign-in, so it can sit on the same site as Teacher’s Desk without the two touching each other’s data.

## What it does

- **Planner**: week view with days and periods, a picker for any week of any term, drag course outline topics onto periods (or tap a topic, then a period), *Auto-plan week*, and *Tell the planner* in plain sentences (“Wednesday no lectures, Friday periods 5–7 graduation”). When lecture time is lost or comes back, lectures move automatically, with Undo.
- **Academic calendar**: the year by month or as a list, with tests, recess, events and how many lectures each day. Upload the year planner or a test or exam timetable (PDF, Word, Excel or a photo read by AI). *Change this day* moves lectures on the planner. Import and export with Google Calendar and Outlook (.ics).
- **Diary**: a page per day with that day’s lectures, what’s on the calendar, and your own notes, to-dos, meetings and deadlines. Unfinished to-dos carry over.
- **Create**: describe what you need (“Year 2 Biochemistry test on enzyme kinetics, 50 marks, 1 hour”) and it is written for university level, or start from a lecture on the planner. Tests are written one question at a time with a memo and a cognitive-level grid. Graphs, AI-drawn diagrams and pictures. Export to Word, PowerPoint or PDF.
- **Modules & outlines**: add each module, then upload its course outline (PDF, Word or Excel). The planner uses it to know what to teach each week.
- **Timetable**: import from Excel or Word, read a photo with AI, or fill the grid by hand. One-week or two-week cycles.
- **Term progress** (Planner › More): for each module, which outline topics are taught, planned or behind.
- **Attendance**: student card barcode scanning, a rotating lecture QR for students without cards, registers from Excel, Word or PDF, and records with check-in times.
  1. *Student card (main method).* Start the scanner and hold each card’s barcode up to the camera. The number is matched to the register with a beep. A card that isn’t recognised can be linked to a student once.
  2. *Lecture QR (backup).* *Show class QR* makes a new code for every lecture, changing every 30 seconds by default so a photo sent to an absent friend stops working. The student scans it, types their student number, and you scan the code on their phone.
  3. *By hand.* Type a number or part of a name, or tick the student in the list.
- **Your account** (Settings): sign in with Google and Lectern is saved to your account (Firebase) and is the same on every device. Or sync through a private GitHub repository (`lectern-data`). The Claude API key never leaves the device.
- **Backup** (Settings): download everything, attendance registers included, as one file.

## Switching on Google sign-in (once)

Lectern uses its own Firebase project, separate from Teacher’s Desk.

1. [console.firebase.google.com](https://console.firebase.google.com) › Create a project, e.g. **Lectern**.
2. Build › Authentication › Get started › Google › Enable.
3. Authentication › Settings › Authorised domains › add `sapphorion.github.io`.
4. Build › Firestore Database › Create database (production mode, a nearby location, e.g. `africa-south1`).
5. Firestore › Rules:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
6. Project settings › Your apps › Web app › register, and copy the `firebaseConfig` into `FIREBASE_CONFIG` in `js/config.js` (or paste it in Settings › Your account on one device to try it first).

## Putting it online

1. Push this repository to GitHub (`Sapphorion/Lectern`).
2. Settings › Pages › Deploy from a branch › `main`, folder `/ (root)`.
3. After a minute it is live at `https://sapphorion.github.io/Lectern/`.

The camera and the students’ check-in link only work on an `https://` address, which GitHub Pages gives you.

## Making changes

- Bump `VERSION` in `sw.js` (`lectern-v1`, `lectern-v2`, …) whenever you change a file, so installed copies pick up the update. If you change Attendance, also bump `CACHE` in `attendance/sw.js`.
- Night-mode overrides for fixed colours in `styles.css` are generated between the `night:auto` markers by `python3 tools/nightgen.py`.
- Everything Lectern stores in the browser is named `lectern…` (IndexedDB `lectern`, `localStorage` keys `lectern.*`, caches `lectern-v*` and `lectern-rollcall-*`), so it never mixes with Teacher’s Desk on the same site.
