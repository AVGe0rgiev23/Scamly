// Draws and removes the current ring warning on the Android main thread.
package com.scamly.pazitel

import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.provider.Settings
import android.view.Gravity
import android.view.WindowManager
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

/**
 * PZ-08: the three-tier banner over the ringing screen (BUILD_PLAN 5c). One simple
 * overlay window, added and removed with WindowManager directly — no Service, no
 * notification channel. VERIFY on a real phone: some launchers/OEM skins restrict
 * TYPE_APPLICATION_OVERLAY more aggressively than stock Android; if the banner never
 * appears despite the permission being granted, that is the first thing to check.
 */
object BannerOverlay {

    private var view: android.view.View? = null

    fun show(context: Context, tier: Tier, reportCount: Int?) {
        if (!Settings.canDrawOverlays(context)) {
            return // permission not granted yet; SetupActivity should have asked for it
        }
        dismiss(context) // never stack two banners

        val windowManager = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        val layout = buildView(context, tier, reportCount)
        val overlayType =
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            } else {
                @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_SYSTEM_ALERT
            }
        val params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.MATCH_PARENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            android.graphics.PixelFormat.TRANSLUCENT,
        )
        params.gravity = Gravity.TOP
        windowManager.addView(layout, params)
        view = layout
    }

    fun upgradeVisible(context: Context, reportCount: Int?) {
        if (view != null) {
            show(context, Tier.REPORTED, reportCount)
        }
    }

    fun dismiss(context: Context) {
        val current = view ?: return
        val windowManager = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        runCatching { windowManager.removeView(current) }
        view = null
    }

    private fun buildView(
        context: Context,
        tier: Tier,
        reportCount: Int?,
    ): android.view.View {
        val (title, background) = when (tier) {
            Tier.HIDDEN -> context.getString(R.string.banner_hidden_title) to Color.parseColor("#D42A3D")
            Tier.REPORTED -> context.getString(
                R.string.banner_reported_title,
                reportCount ?: 0,
            ) to Color.parseColor("#D42A3D")
            Tier.UNKNOWN -> context.getString(R.string.banner_unknown_title) to Color.parseColor("#B8860B")
            Tier.SILENT -> return LinearLayout(context) // never called for Silent; empty fallback
        }

        val titleView = TextView(context).apply {
            text = title
            textSize = 18f
            setTextColor(Color.WHITE)
            setPadding(32, 32, 32, 8)
        }
        val warningView = TextView(context).apply {
            text = context.getString(R.string.banner_pre_warning)
            textSize = 14f
            setTextColor(Color.WHITE)
            setPadding(32, 0, 32, 16)
        }
        val openButton = Button(context).apply {
            text = context.getString(R.string.banner_open_scamly)
            setOnClickListener {
                val intent = Intent(Intent.ACTION_VIEW, Uri.parse("https://scamly-ag777.vercel.app/protected"))
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                context.startActivity(intent)
                dismiss(context)
            }
        }

        return LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(background)
            addView(titleView)
            addView(warningView)
            addView(openButton)
        }
    }
}
