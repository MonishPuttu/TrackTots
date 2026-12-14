# TrackTots

<!-- brag:start -->
<p align="center">
  <a href="brag-output/brag.mp4"><img src="brag-output/brag.gif" alt="TrackTots launch video" width="100%"></a>
  <br>
  <sub>▶ <a href="brag-output/brag.mp4"><b>Watch the 36-second project video (architecture, decisions, stack)</b></a> (36s)</sub>
</p>
<!-- brag:end -->


Automatic class attendance for parents: TrackTots marks your child present when you arrive at their class, using background location and a geofence around each class location, and reminds you when it's pickup time.

## Features

- **Automatic check-in:** a background location task checks every minute or 50 m; inside the class geofence (100 m by default) and within ±15 minutes of class start, attendance is marked and you get a notification.
- **Classes and children:** schedules, instructors, categories and a map picker for each class location.
- **Records and reports:** calendar, weekly trends, attendance by class, pickup reminders, and CSV export.
- **Offline-first:** everything is stored on the device with WatermelonDB (SQLite); no backend server.

## Tech stack

Expo · React Native · TypeScript · WatermelonDB · Expo Location / TaskManager / Notifications · Zustand · React Navigation

## Run locally

```bash
npm install
npx expo run:android   # or: npx expo run:ios
```
