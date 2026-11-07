import { registerSW } from "virtual:pwa-register"

export const registerPWA = () => {
  if (!("serviceWorker" in navigator)) {
    return
  }

  registerSW({
    immediate: true,
    // Installed apps are often resumed instead of reloaded, so check for a new build when the
    // app comes back into view and hourly while open. autoUpdate reloads once the new build activates.
    onRegisteredSW(_swUrl, registration) {
      if (!registration) {
        return
      }

      const checkForUpdate = () => {
        if (navigator.onLine) {
          registration.update().catch(() => {})
        }
      }

      setInterval(checkForUpdate, 60 * 60 * 1000)
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          checkForUpdate()
        }
      })
    },
  })
}
