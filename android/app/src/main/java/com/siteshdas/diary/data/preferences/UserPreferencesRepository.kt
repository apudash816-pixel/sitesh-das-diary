package com.siteshdas.diary.data.preferences

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.floatPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

private val Context.diaryPreferencesDataStore: DataStore<Preferences> by preferencesDataStore(
    name = "sitesh_das_diary_prefs"
)

data class UserSettings(
    val isDarkMode: Boolean = false,
    val lyricsFontSizeSp: Float = 18f
)

class UserPreferencesRepository(private val context: Context) {

    private object Keys {
        val IS_DARK_MODE = booleanPreferencesKey("is_dark_mode")
        val LYRICS_FONT_SIZE_SP = floatPreferencesKey("lyrics_font_size_sp")
    }

    val settingsFlow: Flow<UserSettings> = context.diaryPreferencesDataStore.data.map { prefs ->
        UserSettings(
            isDarkMode = prefs[Keys.IS_DARK_MODE] ?: false,
            lyricsFontSizeSp = (prefs[Keys.LYRICS_FONT_SIZE_SP] ?: 18f).coerceIn(14f, 30f)
        )
    }

    suspend fun setDarkMode(enabled: Boolean) {
        context.diaryPreferencesDataStore.edit { prefs ->
            prefs[Keys.IS_DARK_MODE] = enabled
        }
    }

    suspend fun setLyricsFontSize(sizeSp: Float) {
        context.diaryPreferencesDataStore.edit { prefs ->
            prefs[Keys.LYRICS_FONT_SIZE_SP] = sizeSp.coerceIn(14f, 30f)
        }
    }
}
