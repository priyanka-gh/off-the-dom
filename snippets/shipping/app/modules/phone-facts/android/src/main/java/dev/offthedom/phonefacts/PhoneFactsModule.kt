package dev.offthedom.phonefacts

import android.content.Context
import android.os.BatteryManager
import android.os.Build
import android.os.Handler
import android.os.Looper
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class PhoneFactsModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("PhoneFacts")

    Function("model") { "${Build.MANUFACTURER} ${Build.MODEL}, Android ${Build.VERSION.RELEASE}" }

    AsyncFunction("batteryPercent") {
      val context = appContext.reactContext ?: throw Exceptions.ReactContextLost()
      val battery = context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
      battery.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
    }

    // On purpose: an error on the UI thread, where no JavaScript can catch it.
    Function("crash") {
      Handler(Looper.getMainLooper()).post { loadReport(null) }
    }
  }

  private fun loadReport(report: String?): Int = report!!.length
}
