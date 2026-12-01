package com.scamly.pazitel

import android.content.Context
import android.net.Uri
import android.provider.ContactsContract

/** The four tiers of BUILD_PLAN 5c's decision table. */
enum class Tier { SILENT, HIDDEN, REPORTED, UNKNOWN }

object RingClassifier {

    /**
     * The LOCAL part of the classification (BUILD_PLAN 5c): never needs the network.
     * [number] is null when the caller withheld their caller ID (CLIR) — Android
     * hands us nothing to look up in that case, which is exactly the "Hidden" tier.
     *
     * Never returns [Tier.REPORTED]: only the caller (CallStateReceiver), after an
     * API call, can upgrade an [UNKNOWN] result to that tier.
     */
    fun classifyLocally(context: Context, number: String?): Tier {
        if (number.isNullOrBlank()) {
            return Tier.HIDDEN
        }
        return if (isKnownContact(context, number)) Tier.SILENT else Tier.UNKNOWN
    }

    private fun isKnownContact(context: Context, number: String): Boolean {
        val uri: Uri = Uri.withAppendedPath(
            ContactsContract.PhoneLookup.CONTENT_FILTER_URI,
            Uri.encode(number),
        )
        val projection = arrayOf(ContactsContract.PhoneLookup._ID)
        return runCatching {
            context.contentResolver.query(uri, projection, null, null, null)?.use { it.count > 0 }
                ?: false
        }.getOrDefault(false) // no READ_CONTACTS permission yet, or a query error: assume unknown
    }
}
