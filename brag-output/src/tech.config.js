window.CFG = {
 "name": "TrackTots", "accent": "#60A5FA", "accent2": "#8B5CF6",
 "arch": {"cols": [
   [{"t":"Expo React Native UI","s":"React Navigation · Zustand"}],
   [{"t":"Background location task","s":"TaskManager · 60 s / 50 m"},{"t":"Geofence check","s":"Haversine · 100 m radius"}],
   [{"t":"Check-in window rule","s":"±15 min of class start"},{"t":"Local notifications","s":"attendance · pickup"}],
   [{"t":"WatermelonDB","s":"SQLite · offline-first"},{"t":"CSV reports","s":"expo-sharing"}]],
  "edges": [["Expo React Native UI","Background location task"],["Background location task","Geofence check"],["Geofence check","Check-in window rule"],["Check-in window rule","Local notifications"],["Check-in window rule","WatermelonDB"],["WatermelonDB","CSV reports"]]},
 "decisions": [
  {"t":"Offline-first on the device","b":"WatermelonDB on SQLite records attendance with no signal and no server, so a child's location never leaves the phone."},
  {"t":"A background task, not polling","b":"Expo TaskManager gets location every minute or 50 m (a foreground service on Android) and decides in the background."},
  {"t":"Rules that avoid false check-ins","b":"Geofence plus a ±15-minute window; every record stores auto vs manual and whether a parent verified it."}],
 "stack": ["Expo","React Native","TypeScript","WatermelonDB","SQLite","Expo Location","TaskManager","Notifications","Zustand","React Navigation"],
 "metrics": [{"raw":"100 m","l":"default geofence (50 m – 5 km)"},{"raw":"±15 min","l":"check-in window"},{"raw":"60 s","l":"background update interval"},{"raw":"0","l":"backend servers needed"}],
 "skills": ["Mobile background processing","Offline-first data","Geolocation","React Native"],
 "person": {"name":"Monish Puttu","role":"Software engineer · full-stack, AI & ML systems","links":["github.com/monishputtu","monishputtu.com"],"status":"Open to opportunities"}
};
