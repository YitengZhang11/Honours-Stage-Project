# FitPlan — Personal Fitness and Workout Planner

FitPlan is a mobile-first Progressive Web App (PWA) prototype for planning weekly workouts, browsing exercise instructions, recording completed sessions, reviewing progress, setting reminders and receiving simple exercise suggestions.

## Run the app

1. Open the repository on GitHub and select **Code → Download ZIP**, or clone it with GitHub Desktop.
2. Serve the project root from a local web server. In VS Code, the Live Server extension can open `index.html`; alternatively, use Python's `http.server` if Python is installed.
3. For PWA installation and notification features, use HTTPS or `localhost`. On iPhone, open the hosted HTTPS page in Safari, use **Share → Add to Home Screen**, then open the installed app.

A static GitHub Pages deployment can host the PWA. The optional `push-server` is separate and is not deployed by GitHub Pages.

## Current prototype capabilities

- On-device demo registration, sign-in, sign-out and profile editing
- Weekly workout plan creation, editing and deletion
- Searchable exercise library with written instructions
- Workout logging with date, exercise, sets, repetitions, optional load, duration and notes
- Seven-day activity chart, weekly goal progress, 28-day summaries and week-on-week comparison
- Local reminders while the PWA is open, plus an optional Web Push test integration
- Rule-based exercise suggestions based on the stated goal, selected fitness level and recent exercise variety

## Important limits

- Accounts and fitness records are stored in the current browser/device only. There is no cloud sync, account recovery or production authentication.
- Use fictional data for coursework demonstrations. Do not enter real health or body measurements.
- A local timer is not reliable when the app is closed. Closed/background Web Push requires a separately hosted HTTPS server, valid VAPID configuration and an iPhone delivery test.
- Recommendations are transparent rules, not a trained AI model or medical advice. Users remain in control of whether to add a suggestion.
- The current platform decision is a responsive PWA. A separate native iOS/Android app is not part of this implementation.

See `docs/interim-report.md` for scope, recommendation rationale, evaluation and interim findings.
