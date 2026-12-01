// Classifies incoming calls and dispatches the overlay and family alert.
package com.scamly.pazitel

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Handler
import android.os.Looper
import android.telephony.TelephonyManager

/**
 * PZ-07: wakes up when the phone's call state changes. Classifies the ring
 * (BUILD_PLAN 5c §"Classification"), shows the banner (PZ-08) and tells the server
 * (PZ-09) — all from the ONE classification, as the design requires.
 *
 * VERIFY on a real phone: a manifest-registered BroadcastReceiver gets roughly
 * 10 seconds to finish (goAsync() extends that a little, used below for the
 * network calls). If PZ-09's network call is ever slow enough to risk that window,
 * move it to a short-lived foreground service instead — do not simply drop it,
 * since the family ping is the whole point of this feature.
 */
class CallStateReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != TelephonyManager.ACTION_PHONE_STATE_CHANGED) {
            return
        }
        val state = intent.getStringExtra(TelephonyManager.EXTRA_STATE)
        if (state != TelephonyManager.EXTRA_STATE_RINGING) {
            if (state == TelephonyManager.EXTRA_STATE_IDLE || state == TelephonyManager.EXTRA_STATE_OFFHOOK) {
                // The call was answered or ended: the banner (if any) should not
                // linger over an active call (BUILD_PLAN 5c, rule 2).
                activeRing = null
                BannerOverlay.dismiss(context.applicationContext)
            }
            return
        }

        // Android sends the call state twice with READ_CALL_LOG. Only the copy
        // with the number extra can distinguish a withheld number from a saved contact.
        if (!intent.hasExtra(TelephonyManager.EXTRA_INCOMING_NUMBER) || activeRing != null) {
            return
        }
        if (context.checkSelfPermission(Manifest.permission.READ_CONTACTS) != PackageManager.PERMISSION_GRANTED) {
            return // Without contacts access we cannot guarantee the Silent tier.
        }

        val appContext = context.applicationContext
        val prefs = Prefs(appContext)
        if (!prefs.isPaired) {
            return // SetupActivity has not finished pairing yet; nothing to do
        }
        val ring = Any()
        activeRing = ring
        ScamlyApi.install(prefs) // make sure the session cookies are loaded for this process

        // Requires READ_CALL_LOG on API 28+ (BUILD_PLAN 5c); null = caller ID withheld.
        val number = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER)
        val local = RingClassifier.classifyLocally(appContext, number)

        if (local == Tier.SILENT) {
            return // a saved contact: no banner, no ping (BUILD_PLAN 5c)
        }

        // Show the LOCAL tier immediately — the banner must never wait on the
        // network (BUILD_PLAN 5c, rule 1). It may be upgraded to "Reported" a
        // moment later, below, if the lookup comes back in time.
        BannerOverlay.show(appContext, local, reportCount = null)

        val pendingResult = goAsync()
        Thread {
            try {
                var finalTier = local
                var reportCount: Int? = null

                if (local == Tier.UNKNOWN && number != null) {
                    // "falls back to Unknown if offline/slow" (BUILD_PLAN 5c): any
                    // failure here just leaves finalTier as Tier.UNKNOWN.
                    runCatching { ScamlyApi.lookupNumber(number) }.getOrNull()?.let { count ->
                        if (count > 0) {
                            finalTier = Tier.REPORTED
                            reportCount = count
                        }
                    }
                }

                if (finalTier == Tier.REPORTED) {
                    mainHandler.post {
                        if (activeRing === ring) {
                            BannerOverlay.upgradeVisible(appContext, reportCount)
                        }
                    }
                }

                // PZ-09: tell the family. The server itself enforces the rate limit
                // for the "unknown" tier (never trust the client) — this call is the
                // same whether or not it ends up actually pushing anyone.
                runCatching {
                    ScamlyApi.sendRingAlert(finalTier.name.lowercase(), reportCount)
                }
            } finally {
                pendingResult.finish()
            }
        }.start()
    }

    companion object {
        // Broadcast callbacks and overlay changes share the main thread.
        private val mainHandler = Handler(Looper.getMainLooper())
        private var activeRing: Any? = null
    }
}
