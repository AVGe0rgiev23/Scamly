package com.scamly.pazitel

import android.content.Context
import java.net.CookieManager
import java.net.HttpCookie
import java.net.URI

/**
 * What this app remembers between runs. Plain SharedPreferences, not
 * EncryptedSharedPreferences — a deliberate simplification for this first skeleton
 * (BUILD_PLAN 5c), written down here rather than hidden: the session cookie this
 * stores is exactly as sensitive as the one the web app already keeps in an
 * HttpOnly browser cookie on the same phone, so it is not a new category of risk,
 * but it is still worth upgrading to EncryptedSharedPreferences before a real
 * install outside a demo.
 */
class Prefs(context: Context) {
    private val prefs = context.getSharedPreferences("pazitel", Context.MODE_PRIVATE)

    var isPaired: Boolean
        get() = prefs.getBoolean("paired", false)
        set(value) = prefs.edit().putBoolean("paired", value).apply()

    var protectedPersonName: String?
        get() = prefs.getString("personName", null)
        set(value) = prefs.edit().putString("personName", value).apply()

    fun saveCookiesFrom(manager: CookieManager) {
        // One line per cookie, "uri|||cookieString". Good enough for the handful of
        // cookies @supabase/ssr sets; a real app might want a small JSON array.
        // NOTE: explicit getURIs() call, not a Kotlin synthetic property — the
        // property name Kotlin would derive from Java's getURIs() is easy to get
        // wrong ("uRIs", not "urIs"), so this spells it out to avoid that trap.
        val store = manager.cookieStore
        val lines = store.getURIs().flatMap { uri -> store.get(uri).map { "${uri}|||${it}" } }
        prefs.edit().putStringSet("cookies", lines.toSet()).apply()
    }

    fun loadCookiesInto(manager: CookieManager) {
        val lines = prefs.getStringSet("cookies", emptySet()) ?: emptySet()
        for (line in lines) {
            val parts = line.split("|||", limit = 2)
            if (parts.size != 2) continue
            runCatching {
                manager.cookieStore.add(URI(parts[0]), HttpCookie.parse(parts[1]).first())
            }
        }
    }
}
