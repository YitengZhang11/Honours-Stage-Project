# FitPlan Interim Project Report

**Project:** RK-26-1235 — Personal Fitness and Workout Planner App  
**Platform:** Mobile-first Progressive Web App (PWA)  
**Notification test device:** iPhone 14 Pro, iOS 26.6  
**Status:** Interim implementation and evaluation plan

## 1. Purpose and scope

FitPlan brings a weekly workout plan, exercise instructions, completed-workout records, progress summaries and reminders into one responsive application. The intended convenience is practical: a user can plan a session, look up an exercise, record what was completed and review recent activity without switching between a calendar, paper notes and a separate spreadsheet.

Following supervisor feedback, tracking has three connected functions: monitoring progress, receiving workout reminders and producing summaries from logged data. Exercise suggestions are also included as a small, explainable feature. This project interprets “mobile/web” as a responsive PWA usable in a desktop browser and installable on an iPhone Home Screen. A separate native iOS or Android app is outside the current implementation unless the supervisor changes the platform requirement.

The first release is a single-device educational prototype. Account details, plans, logs and reminders are stored in the browser. There is no cloud synchronisation, account recovery or production-grade authentication. It is not a medical product.

## 2. Objectives and deliverables

1. Provide local demo registration, sign-in, sign-out and editable user preferences.
2. Let a user create, edit and delete weekly workout sessions.
3. Provide a searchable exercise library with difficulty labels and written instructions.
4. Let a user record, review, edit and delete completed workout records.
5. Show a seven-day activity chart, weekly goal progress, 28-day session/minute summaries and a comparison with the previous week.
6. Let a user schedule reminders and demonstrate the actual delivery mode on the target iPhone.
7. Suggest relevant exercises from the stated goal, selected fitness level and recent exercise history, and let the user add a suggestion to the weekly plan.

Deliverables are the responsive PWA, its local profile/planning/logging/tracking/reminder features, the explainable recommendation component, requirements and platform decision records, this interim report, and an evidence-based final evaluation.

## 3. Tracking and recommendation design

### Progress insights

The dashboard visualises completed workouts over the last seven days. It summarises the last 28 days by session count, recorded training minutes and the most frequently logged exercise category. A week-on-week comparison reports whether this week's completed-session count is higher, lower or unchanged compared with last week. These are descriptions of user-entered records; they do not estimate health, fitness, calories or clinical outcomes.

### Exercise suggestions

Research on activity recommendation has used a person's past activity and goal to tailor proposed plans and reminders [1]. A pilot recommender study found that some participants tried suggested activities, but their views of recommendation accuracy were mixed [2]. Research into personalised activity apps also reports that users value actionable suggestions and autonomy, while some express privacy concerns about supplying personal data [3].

For this prototype, suggestions use a deterministic scoring method rather than machine learning:

- Map common terms in the user's stated fitness goal to a broad focus such as strength, cardio, core or mobility.
- Rank exercises higher when they match that focus and the user's selected fitness level.
- Lower the rank of exercises recorded in the previous 14 days to encourage variety.
- Show a short reason and let the user add a suggestion to the weekly plan, then edit or delete it.

The recommendation does not use age, height or weight. It does not claim that an exercise is optimal, medically suitable or clinically validated. The rules are inspectable and user-controlled.

### Reminders

A local browser timer can display a reminder while the PWA remains open. It cannot guarantee delivery while the browser or app is closed. Background or closed-app delivery requires a separately deployed HTTPS Web Push service, valid VAPID keys, user permission and device-specific testing. Permission alone is not proof of delivery. The push-server folder is a development/testing component and is not hosted automatically by GitHub Pages.

## 4. Methodology and tools

The project follows iterative software development: maintain a requirements baseline; refine the mobile-first screens and data fields; implement and review one feature at a time; perform requirements-linked walkthroughs with fictional data; compare displayed summaries with hand-calculated values; record defects and notification evidence; and revise the scope and final report based on findings.

The implementation uses HTML, CSS, JavaScript, browser local storage, a PWA manifest and service worker, and Web Notifications/Push APIs where supported. Technology choices may be refined during development.

## 5. Evaluation plan

| Area | Evidence and success criterion |
|---|---|
| Account and profile | Demonstrate registration, sign-in, sign-out and saved profile edits on one browser/device; identify this as local demo authentication. |
| Weekly planning | Create and edit a weekly plan; confirm saved values and visible changes. |
| Exercise library | Search and read an exercise's instructions and difficulty level. |
| Workout tracking | Log, edit and delete fictional sessions; confirm the history and chart update. |
| Progress insights | Compare session/minute values with hand-calculated records and inspect empty-data messaging. |
| Recommendations | Change goal, fitness level and recent logs; confirm the suggestions respond, explain their rationale and can be added as editable plan entries. |
| Reminders | On iPhone 14 Pro/iOS 26.6, separately record installation, permission, scheduling, cancellation and actual delivery with the app open, backgrounded and closed. Do not claim background delivery until observed. |
| Responsive usability | Walk through core tasks on desktop and phone-sized screens; record readability, navigation and accessibility issues. |

Before final submission, report each check as pass, fail or not tested, attach permitted evidence and explain unresolved issues. External participant testing requires supervisor/module approval and an ethics check before recruitment.

## 6. Risks and constraints

| Risk or constraint | Impact and mitigation |
|---|---|
| Local-only account and storage | No multi-device access; browser data can be cleared. State the limit clearly, use fictional data and do not describe it as cloud authentication. |
| iOS notification restrictions or missing server | Reminders may not arrive while the PWA is closed. Test on the target iPhone and distinguish local timers from Web Push. |
| Sparse or inaccurate logs | Trends and suggestions may mislead. Show date ranges, provide empty states, allow edits and avoid health claims. |
| Basic rules may not fit every user | Explain suggestions, keep them optional and user-controlled, limit data collection and evaluate with predefined examples. |
| Native app, cloud accounts or advanced AI scope growth | Could exceed project time. Keep out of the initial release unless agreed with the supervisor. |
| External media rights | Prefer original text instructions or record source and licence before adding third-party images/videos. |

## 7. Ethical, legal and commercial considerations

Use fictional profile and training records. Age, height and weight are optional demonstration fields, but the recommendation rules do not use them. Tell users that data remains in the browser and may be lost if local site data is cleared. Do not collect other participants' data without approval. Any future hosted service needs a new assessment of security, retention, consent and applicable UK GDPR obligations.

Exercise instructions are general information only. The app must not diagnose, prescribe rehabilitation, assess injury risk or claim medical benefit. Suggestions stay optional, explainable and editable. The project is an academic prototype with no current revenue or hosting budget. A future product might use freemium or institution/club licensing, but this project will not validate a market or commercial claims. Relevant competitors include workout planners and wearable-linked fitness services.

## 8. Interim progress and next work

The repository already contains local sign-in, profile editing, weekly plan management, a searchable written exercise library, workout logging, a seven-day chart, weekly goal progress, reminders and an optional Web Push test server. The current changes add an explicit fitness-level preference, a 28-day progress summary and week-on-week comparison, and explainable exercise suggestions that can be added to the plan.

Remaining work is to review the running PWA against the acceptance scenarios using fictional records, gather iPhone reminder evidence, refine accessibility/mobile layout issues and update the final scope and report from observed results. A PWA decision does not automatically satisfy a requirement for a separate native mobile application; confirm this interpretation with the supervisor.

## 9. AI-use acknowledgement

AI assistance was used to help structure this interim report, explain and implement software changes, and identify published research for the student to review. The student must inspect the implementation, check every cited source, amend the description to match their own work and keep an accurate record of further AI use. AI-generated text or code must not be presented as independent student research or unacknowledged original work. The student remains responsible for the submitted work and citations.

## References

[1] Rabbi, M., Aung, M.H., Zhang, M. and Choudhury, T. (2018) ‘An Adaptive, Data-Driven Personalized Advisor for Increasing Physical Activity’, *Journal of Healthcare Informatics Research*. Available at: https://pubmed.ncbi.nlm.nih.gov/30418890/ (Accessed: 6 December 2026).

[2] Agans, J.P., Ma, F., Schade, S. and Sciamanna, C. (2025) ‘Supporting physical activity adoption through recommender system technology: A pilot study’, *Journal of Health Psychology*, 30(6), pp. 1319–1333. doi: 10.1177/13591053241242541. Available at: https://pubmed.ncbi.nlm.nih.gov/38627975/ (Accessed: 6 December 2026).

[3] Tong, H.L., Quiroz, J.C., Kocaballi, A.B., Ijaz, K., Coiera, E., Chow, C.K. and Laranjo, L. (2022) ‘A personalized mobile app for physical activity: An experimental mixed-methods study’, *Digital Health*, 8. doi: 10.1177/20552076221115017. Available at: https://pubmed.ncbi.nlm.nih.gov/35898287/ (Accessed: 6 December 2026).
