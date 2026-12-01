// „Scamly Пазител“ app module. Deliberately ZERO third-party libraries beyond
// AndroidX basics: the HTTP client is the JDK's own HttpURLConnection + CookieManager
// (see ScamlyApi.kt), so there is nothing extra for Gradle to resolve or for us to
// defend in terms of licences. Keep it that way unless there is a strong reason not to.
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.scamly.pazitel"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.scamly.pazitel"
        // API 28 (Android 9): reading the incoming number from the PHONE_STATE
        // broadcast needs READ_CALL_LOG from this version on (BUILD_PLAN 5c).
        minSdk = 28
        targetSdk = 35
        versionCode = 1
        versionName = "0.1"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
}
