// Guides a family member through permissions and paired-device sign-in.
package com.scamly.pazitel

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.provider.Settings
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import android.content.pm.PackageManager
import kotlin.concurrent.thread

/**
 * PZ-05 (permissions) + PZ-06 (pairing). One screen, on purpose — the family member
 * does this once, standing next to the protected person's phone.
 */
class SetupActivity : AppCompatActivity() {

    private val requiredPermissions = arrayOf(
        android.Manifest.permission.READ_PHONE_STATE,
        android.Manifest.permission.READ_CALL_LOG,
        android.Manifest.permission.READ_CONTACTS,
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_setup)

        val prefs = Prefs(this)
        ScamlyApi.install(prefs)

        val statusText = findViewById<TextView>(R.id.statusText)
        val grantPermissionsButton = findViewById<Button>(R.id.grantPermissionsButton)
        val grantOverlayButton = findViewById<Button>(R.id.grantOverlayButton)
        val codeInput = findViewById<EditText>(R.id.codeInput)
        val pairButton = findViewById<Button>(R.id.pairButton)

        if (prefs.isPaired) {
            statusText.text = getString(R.string.setup_success) + "\n" + (prefs.protectedPersonName ?: "")
        } else if (!hasAllPermissions() || !Settings.canDrawOverlays(this)) {
            statusText.setText(R.string.setup_need_permissions)
        }

        grantPermissionsButton.setOnClickListener {
            ActivityCompat.requestPermissions(this, requiredPermissions, REQUEST_PERMISSIONS)
        }

        grantOverlayButton.setOnClickListener {
            val intent = Intent(
                Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                Uri.parse("package:$packageName"),
            )
            startActivity(intent)
        }

        pairButton.setOnClickListener {
            val code = codeInput.text.toString().trim()
            if (code.length != 6) {
                Toast.makeText(this, R.string.setup_error, Toast.LENGTH_SHORT).show()
                return@setOnClickListener
            }
            pairButton.isEnabled = false
            // A network call must never run on the main thread; this is the
            // simplest possible background thread for one request. If Roberta/
            // Codex add more network calls later, switch to a coroutine instead.
            thread {
                try {
                    val result = ScamlyApi.redeemPairingCode(code)
                    val name = result.optString("displayName", "")
                    prefs.isPaired = true
                    prefs.protectedPersonName = name
                    runOnUiThread {
                        statusText.text = getString(R.string.setup_success) + "\n" + name
                        pairButton.isEnabled = true
                    }
                } catch (error: ScamlyApi.ApiException) {
                    runOnUiThread {
                        Toast.makeText(this, error.messageBg, Toast.LENGTH_LONG).show()
                        pairButton.isEnabled = true
                    }
                } catch (error: Exception) {
                    runOnUiThread {
                        Toast.makeText(this, "Няма връзка. Опитайте отново.", Toast.LENGTH_LONG).show()
                        pairButton.isEnabled = true
                    }
                }
            }
        }
    }

    private fun hasAllPermissions(): Boolean =
        requiredPermissions.all {
            ContextCompat.checkSelfPermission(this, it) == PackageManager.PERMISSION_GRANTED
        }

    companion object {
        private const val REQUEST_PERMISSIONS = 1001
    }
}
