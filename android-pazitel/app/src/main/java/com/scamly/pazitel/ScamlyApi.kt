package com.scamly.pazitel

import org.json.JSONObject
import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.CookieManager
import java.net.CookiePolicy
import java.net.URL
import javax.net.ssl.HttpsURLConnection

/**
 * Talks to the EXISTING Scamly web backend — no new auth system (BUILD_PLAN 5c).
 *
 * Deliberately built on the JDK's own HttpURLConnection + CookieManager, not OkHttp
 * or Retrofit: one fewer Gradle dependency to resolve, and it is enough for three
 * small JSON calls.
 *
 * Why no Origin/CSRF header is needed: our server's same-origin check
 * (src/server/security/origin.ts) allows a non-GET request through when it has
 * NEITHER a `Sec-Fetch-Site` NOR an `Origin` header — "not a browser (curl, a
 * server script); CSRF needs a browser with cookies". A plain HttpURLConnection
 * never sends either header (those are added by a browser's fetch, never by this
 * kind of client), so every POST below is treated the same way curl would be: no
 * extra header juggling needed. VERIFY this still holds if the server's rule ever
 * changes (docs/BUILD_PLAN.md 5c, docs/HOW_IT_WORKS.md).
 *
 * Cookies: a process-wide [CookieManager] remembers the session cookies
 * POST /api/pairing/redeem sets (HttpOnly is irrelevant here — that only restricts
 * JavaScript in a browser, not this client) and replays them on every later call.
 * [Prefs] additionally saves them to disk so they survive the app restarting.
 */
object ScamlyApi {

    // CHANGE THIS to the real deployed site before a real demo. The live site today:
    private const val BASE_URL = "https://scamly-ag777.vercel.app"

    private val cookieManager = CookieManager(null, CookiePolicy.ACCEPT_ALL)

    /** Call once, e.g. from the Application class or SetupActivity.onCreate(). */
    fun install(prefs: Prefs) {
        java.net.CookieHandler.setDefault(cookieManager)
        prefs.loadCookiesInto(cookieManager)
    }

    class ApiException(val statusCode: Int, val code: String, val messageBg: String) :
        Exception("$statusCode $code: $messageBg")

    /** POST /api/pairing/redeem { code } -> stores the resulting session cookies. */
    @Throws(ApiException::class)
    fun redeemPairingCode(code: String, prefs: Prefs): JSONObject {
        val body = JSONObject().put("code", code)
        val result = postJson("/api/pairing/redeem", body)
        prefs.saveCookiesFrom(cookieManager)
        return result
    }

    /** POST /api/pazitel/lookup-number { phone } -> { reportCount }. */
    @Throws(ApiException::class)
    fun lookupNumber(phone: String): Int {
        val body = JSONObject().put("phone", phone)
        return postJson("/api/pazitel/lookup-number", body).getInt("reportCount")
    }

    /**
     * POST /api/pazitel/ring-alert { tier, reportCount? } -> { sent }.
     * Fire-and-forget from the caller's point of view (PZ-09): a failure here must
     * never stop the on-screen banner, which already happened locally.
     */
    @Throws(ApiException::class)
    fun sendRingAlert(tier: String, reportCount: Int? = null): Boolean {
        val body = JSONObject().put("tier", tier)
        if (reportCount != null) {
            body.put("reportCount", reportCount)
        }
        return postJson("/api/pazitel/ring-alert", body).getBoolean("sent")
    }

    @Throws(ApiException::class)
    private fun postJson(path: String, body: JSONObject): JSONObject {
        val url = URL(BASE_URL + path)
        val connection = url.openConnection() as HttpsURLConnection
        connection.requestMethod = "POST"
        connection.doOutput = true
        connection.connectTimeout = 10_000
        connection.readTimeout = 10_000
        connection.setRequestProperty("Content-Type", "application/json")
        connection.setRequestProperty("Accept", "application/json")

        OutputStreamWriter(connection.outputStream, Charsets.UTF_8).use { it.write(body.toString()) }

        val status = connection.responseCode
        val stream = if (status in 200..299) connection.inputStream else connection.errorStream
        val text = BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
        val json = if (text.isBlank()) JSONObject() else JSONObject(text)

        if (status !in 200..299) {
            val error = json.optJSONObject("error")
            throw ApiException(
                status,
                error?.optString("code") ?: "unknown",
                error?.optString("messageBg") ?: "Нещо се обърка.",
            )
        }
        return json
    }
}
