# „Scamly Пазител“ for Android

The companion shows a warning while a suspicious call rings and can alert the
family through the Scamly backend. See BUILD_PLAN section 5c for the design.

## Build

Use JDK 17, Android SDK Platform 35 and Android SDK Build Tools 34.0.0. Open
`android-pazitel/` in Android Studio or run the checked-in wrapper from that
directory:

```powershell
.\gradlew.bat :app:assembleDebug :app:lintDebug
```

On macOS or Linux, call `./gradlew` with the same tasks. The wrapper downloads and
verifies the pinned Gradle 8.10.2 distribution. The debug APK is written to
`app/build/outputs/apk/debug/app-debug.apk`. Both tasks passed on Windows. The
checks below still need real phones.

## Real-phone checks

Use a disposable protected person with a family account that already receives
web push notifications.

| Task  | Check                                                                                                                                                                                                                                                                      |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PZ-05 | Install the APK and grant phone state, call log, contacts and overlay access from the setup screen.                                                                                                                                                                        |
| PZ-06 | Generate a fresh six-digit code in the live family dashboard. Redeem it in the Android app and confirm that the protected person's name appears. Close and reopen the app to check that the pairing survived.                                                              |
| PZ-07 | Test from a saved contact, a withheld number and an unsaved number. The saved contact should produce no warning or push. Withheld and unsaved calls should show their respective warnings only once. Use a number with an approved test report to check the reported tier. |
| PZ-08 | Confirm that answering or ending the call removes the warning. Tap the warning during another ring and confirm that it opens the Scamly check page. Pair the web app with a separate fresh code before testing this link.                                                  |
| PZ-09 | Check that the signed-in family phone receives the ring alert. Verify that a second unknown ring within ten minutes produces no second family alert and that the local warning still appears.                                                                              |

## Implementation notes

- The app uses the live HTTPS backend on `main`. The native HTTP session and the
  browser's installed web app session belong to separate clients, so pair them
  separately.
- The app restores its stored session once per process and saves cookie changes
  from each response. The prototype uses private, unencrypted SharedPreferences
  for the session.
- The banner is local. For an unknown caller, the lookup uses 1.5-second connect
  and read timeouts. The ring alert uses 2.5 seconds for each. The Android receiver
  displays the initial banner before either request and keeps it if the network
  call fails.
- Android can deliver two phone-state broadcasts for the same ring. The receiver
  uses the copy carrying the caller-number field, which may be empty for a
  withheld number. A late report lookup only upgrades the same visible ring.
