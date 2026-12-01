// „Scamly Пазител“: the ringing-call guardian (IDEAS.md #22, BUILD_PLAN 5c, task PZ-05).
// A separate Android project — it does not touch the Next.js app at all.
pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "pazitel"
include(":app")
