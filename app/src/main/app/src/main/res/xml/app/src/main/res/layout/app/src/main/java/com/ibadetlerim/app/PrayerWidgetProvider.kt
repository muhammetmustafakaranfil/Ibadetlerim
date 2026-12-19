package com.ibadetlerim.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews

class PrayerWidgetProvider : AppWidgetProvider() {
    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        val prefs = context.getSharedPreferences("IbadetlerimPrefs", Context.MODE_PRIVATE)
        val city = prefs.getString("city", "KONUM") ?: "KONUM"
        val farz = prefs.getString(
            "farz_text",
            "İmsak: 05:42 | Güneş: 07:12 | Öğle: 13:14\nİkindi: 16:02 | Akşam: 18:38 | Yatsı: 20:05"
        )
        val nafile = prefs.getString(
            "nafile_text",
            "Teheccüd: 03:15 • İşrak: 07:58 • Evvabin: 19:10"
        )

        for (appWidgetId in appWidgetIds) {
            val views = RemoteViews(context.packageName, R.layout.widget_prayer)
            views.setTextViewText(R.id.widget_city, city.uppercase())
            views.setTextViewText(R.id.widget_farz_row, farz)
            views.setTextViewText(R.id.widget_nafile_row, nafile)

            val intent = Intent(context, MainActivity::class.java)
            val pendingIntent = PendingIntent.getActivity(
                context, 0, intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.widget_root, pendingIntent)
            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}
