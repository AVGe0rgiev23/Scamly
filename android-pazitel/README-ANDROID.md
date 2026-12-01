# „Scamly Пазител“ — Android skeleton (tasks PZ-05 … PZ-09)

**Read this before touching anything else.** This was written by Alex's Claude
Code session, by hand, with **no Android SDK or Gradle available to compile or run
it**. It is a best-effort, carefully-reasoned skeleton, not verified code. Treat it
the way you would treat a first draft from a teammate who had to work blind: likely
mostly right, but not to be trusted until it builds and runs once.

Full design and the "why" behind every decision: `docs/BUILD_PLAN.md` section 5c
and `docs/pazitel-split.md` (both on branch `feature/pazitel-backend`, or on
`main` once that branch is merged).

## Your very first step

Open this folder (`android-pazitel/`) as a project in Android Studio and build it.
**Do not write any new feature code before this succeeds once.** Likely first
problems, roughly in order of likelihood:

1. **Gradle/AGP/Kotlin version mismatch.** `build.gradle.kts` (root) pins AGP
   8.7.2 and Kotlin 2.0.21; `gradle/wrapper/gradle-wrapper.properties` pins Gradle
   8.10.2. If your Android Studio is older or newer, it will usually offer to fix
   the versions for you — accept that, don't fight it.
2. **The `gradle-wrapper.jar` binary is missing** (a text file like this repo can't
   usefully hold a binary). Android Studio normally regenerates it the first time
   you open the project and it asks to sync; if not, run `gradle wrapper` once
   with any local Gradle install, or just use Android Studio's own bundled Gradle.
3. **Manifest/receiver warnings.** `CallStateReceiver` is registered in the
   manifest for `android.intent.action.PHONE_STATE`. This is one of the actions
   Android 8+ still allows a manifest (implicit) receiver for, but **verify this
   on your target API level** — if the receiver silently never fires on a real
   phone, re-register it at runtime instead (`registerReceiver()` in
   `SetupActivity.onCreate()`), which always works regardless of OS version.

## What's actually built (and what to test, in this order)

| #     | File(s)                                                                             | What it does                                                                                                                                                                                    | How to check it on a real phone                                                                                                                                                                                                                     |
| ----- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PZ-05 | `SetupActivity.kt`, `AndroidManifest.xml`, `activity_setup.xml`                     | Asks for the 3 runtime permissions (phone state, call log, contacts) + the separate "draw over other apps" permission                                                                           | Install the app, tap through both permission buttons, confirm Android's own settings screen shows them granted                                                                                                                                      |
| PZ-06 | `ScamlyApi.kt` (`redeemPairingCode`), `Prefs.kt`                                    | Reuses the EXISTING pairing flow: get a real 6-digit code from the family dashboard on the live site, type it in, it calls `POST /api/pairing/redeem` exactly like the web `/svarzhi` page does | A real pairing code from `https://scamly-ag777.vercel.app` should pair successfully and show the protected person's name                                                                                                                            |
| PZ-07 | `CallStateReceiver.kt`, `RingClassifier.kt`                                         | Listens for the phone ringing; classifies Silent / Hidden / Unknown locally, then asks the server whether it's "Reported"                                                                       | Call the test phone from: (a) a saved contact → nothing should happen; (b) an unsaved number → amber banner; (c) a number with caller ID withheld (most carriers let you dial `#31#<number>` to hide yours for one call) → red "Скрит номер" banner |
| PZ-08 | `BannerOverlay.kt`, `strings.xml`                                                   | The banner itself, in the three colours, with the same pre-warning line on every one                                                                                                            | Visible while ringing; disappears the moment the call is answered or missed                                                                                                                                                                         |
| PZ-09 | `ScamlyApi.kt` (`sendRingAlert`), wired at the end of `CallStateReceiver.onReceive` | Tells the family — **but only once the backend branch (`feature/pazitel-backend`) is merged**, since Vercel does not deploy feature branches                                                    | On a second phone, signed in as a family member of the same protected person, a push notification should arrive during the test call                                                                                                                |

## Known simplifications, written down on purpose (not secrets, not oversights)

- **No encryption of the stored session.** `Prefs.kt` uses plain
  `SharedPreferences`, not `EncryptedSharedPreferences`. It holds exactly the kind
  of session the web app already keeps in an HttpOnly cookie on the same phone, so
  it is not a new category of risk, but it should be upgraded before a real
  (non-demo) install.
- **No third-party HTTP library.** `ScamlyApi.kt` is built on the JDK's own
  `HttpURLConnection` + `CookieManager`, specifically so there is nothing extra for
  Gradle to resolve and no new licence to add to `THIRD_PARTY_LICENSES.md`. If this
  ever grows past three or four simple JSON calls, switching to OkHttp/Retrofit is
  reasonable — just update that file too.
- **One background thread per ring**, not WorkManager or coroutines. Simplest
  thing that works for "make one or two quick network calls when a call rings."
- **The base URL is hard-coded** in `ScamlyApi.kt` (`BASE_URL`) to the live
  Vercel URL. Change it to `http://<your computer's LAN IP>:3000` while testing
  against a local `npm run dev`, on the same Wi-Fi as the phone.

## If something doesn't compile

That's expected for a first pass written without a compiler. Fix it directly in
Android Studio — it will usually tell you exactly which line and why. If a fix
changes the _design_ described in `docs/BUILD_PLAN.md` section 5c (for example,
the exact tier names, the endpoint shapes, or the rate-limit rule), update that
doc in the same spirit the rest of this project does: the doc and the code should
never disagree about what the app actually does.
