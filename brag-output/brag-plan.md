# /brag plan — TrackTots

**What it is:** A React Native (Expo) app for parents that marks a child's class attendance automatically when they arrive at class, using background location and a geofence around each class.
**Who it's for:** Parents juggling kids' activities (music, sports, academics, arts) who want an effortless record of attendance and pickup reminders.
**What sets it apart:** Zero-tap attendance: pin the class once, and a background task checks location, matches the geofence and the check-in window, marks "present" and notifies you.
**Most impressive true claim:** "Class started. Attendance: done. Nobody tapped a thing."
**Visual hook:** A lock-screen notification: "Attendance Marked ✓ — Aarav is now marked present for Piano Lessons" (the app's real notification text).
**Tone:** friendly, clean product launch; blue → violet brand gradient.
**Share caption:** "Never miss a class."

## What's real
- **Copy and behaviour from the code:** notification texts ("Attendance Marked ✓ …", "Pickup Reminder 🏫 — Time to pick up from …!") from `src/services/NotificationService.ts`; background checks every 60 s / 50 m, Haversine distance, ±15-minute check-in window and `detectionMethod: 'geofence'` from `src/services/LocationService.ts`; 100 m default geofence radius (50–5000 m) and 15-minute pickup-reminder default from `src/screens/classes/AddClassScreen.tsx`
- **Screens rebuilt from the components:** Home ("Welcome back!", "Track Your Kids' Classes", Attendance Overview stats, Today's Schedule, Quick Actions), Add Class (categories Music/Sports/Academic/Arts, class colors), Pick Location map picker, Reports (This Month / Last Month / This Year, Weekly Trend, Attendance by Class, Export)
- **Theme:** `src/constants`: primary `#3B82F6`, secondary `#8B5CF6`, success `#10B981`, warning `#F59E0B`, gray scale; system font rendered as Inter
- **Illustrative:** child and class names, school name and all dashboard/report numbers are sample data (labelled "Sample data shown" in scene 5). The map is a stylised SVG: the app uses Leaflet + OpenStreetMap tiles, which were blocked in the render sandbox. The app can't run on web (native SQLite via WatermelonDB, background location), so screens are HTML rebuilds, not recordings.

## Storyboard (base 21 s → 42 s with narration)
| # | Scene | On screen |
|---|-------|-----------|
| 1 | Hook | "Class started. Attendance: done." + lock-screen "Attendance Marked ✓" notification |
| 2 | Reveal | TrackTots + "Automatic class attendance for your kids — powered by geofencing." |
| 3 | Step 1 | Add Class form → Pick on Map → pin + geofence circle → Confirm Location |
| 4 | Step 2 | Map: phone dot drives into the 100 m geofence, fence turns green, notification; background every minute / 50 m, ±15 min window |
| 5 | Step 3 | Home dashboard + pickup reminder + Reports (weekly trend, by class, Export) |
| 6 | Outro | "Never miss a class." + stack + GitHub |

## Sound
E major, 108 bpm, light and bright; notification chimes in key, key ticks under typing, taps as clicks, swell as the geofence appears, success chime on auto check-in.

## Recruiter cut (36 s, no narration)
The current `brag.mp4` is aimed at recruiters and hiring managers: the product story above, then an engineering segment and a "Built by" end card. No voice-over.

| Time | Segment |
|------|---------|
| 0–18.5 s | Product cut (scenes above) |
| 18.5–30.1 s | **Under the hood**: architecture (Expo React Native UI → Background location task / Geofence check → Check-in window rule / Local notifications → WatermelonDB / CSV reports) → **Why it's built this way** (3 decisions) → **Stack & results** |
| 30.1–32.5 s | Product outro |
| 32.5–end | **Built by Monish Puttu**: Software engineer · full-stack, AI & ML systems · this project shows Mobile background processing, Offline-first data, Geolocation, React Native · github.com/monishputtu · monishputtu.com |

Engineering decisions shown:
1. **Offline-first on the device** — WatermelonDB on SQLite records attendance with no signal and no server, so a child's location never leaves the phone.
2. **A background task, not polling** — Expo TaskManager gets location every minute or 50 m (a foreground service on Android) and decides in the background.
3. **Rules that avoid false check-ins** — Geofence plus a ±15-minute window; every record stores auto vs manual and whether a parent verified it.

Stack: Expo, React Native, TypeScript, WatermelonDB, SQLite, Expo Location, TaskManager, Notifications, Zustand, React Navigation
Metrics: 100 m (default geofence (50 m – 5 km)); ±15 min (check-in window); 60 s (background update interval); 0 (backend servers needed)

Sources for re-rendering are in `brag-output/src/` (composition, `tech.config.js`, `audio.json`); rebuild with the `project-showcase` skill's `recruiter_cut.py`.
