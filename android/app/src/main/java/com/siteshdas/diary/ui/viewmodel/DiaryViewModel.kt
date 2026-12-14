package com.siteshdas.diary.ui.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.siteshdas.diary.data.local.DiaryDatabase
import com.siteshdas.diary.data.model.CategoryEntity
import com.siteshdas.diary.data.model.CategoryWithCount
import com.siteshdas.diary.data.model.LyricistEntity
import com.siteshdas.diary.data.model.SongEntity
import com.siteshdas.diary.data.preferences.UserPreferencesRepository
import com.siteshdas.diary.data.preferences.UserSettings
import com.siteshdas.diary.data.repository.DiaryRepository
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

@OptIn(ExperimentalCoroutinesApi::class)
class DiaryViewModel(application: Application) : AndroidViewModel(application) {

    private val database = DiaryDatabase.getInstance(application)
    private val repository = DiaryRepository(database.diaryDao())
    private val preferences = UserPreferencesRepository(application)

    private val _searchQuery = MutableStateFlow("")
    val searchQuery: StateFlow<String> = _searchQuery.asStateFlow()

    val settings: StateFlow<UserSettings> = preferences.settingsFlow.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = UserSettings()
    )

    val lyricist: StateFlow<LyricistEntity?> = repository.observeLyricist().stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = null
    )

    val categories: StateFlow<List<CategoryWithCount>> =
        repository.observeCategoriesWithCount().stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = emptyList()
        )

    val favoriteSongIds: StateFlow<Set<String>> =
        repository.observeFavoriteSongIds()
            .map { it.toSet() }
            .stateIn(
                scope = viewModelScope,
                started = SharingStarted.WhileSubscribed(5_000),
                initialValue = emptySet()
            )

    val favoriteSongs: StateFlow<List<SongEntity>> =
        repository.observeFavoriteSongs().stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = emptyList()
        )

    val searchResults: StateFlow<List<SongEntity>> = _searchQuery
        .flatMapLatest { raw ->
            val trimmed = raw.trim()
            if (trimmed.isEmpty()) flowOf(emptyList())
            else repository.searchSongsOffline(trimmed)
        }
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = emptyList()
        )

    init {
        viewModelScope.launch {
            DiaryDatabase.ensureSeeded(application, database)
        }
    }

    fun observeCategory(categoryId: String): Flow<CategoryEntity?> =
        repository.observeCategoryById(categoryId)

    fun observeSongsByCategory(categoryId: String): Flow<List<SongEntity>> =
        repository.observeSongsByCategory(categoryId)

    fun observeSong(songId: String): Flow<SongEntity?> =
        repository.observeSongById(songId)

    fun updateSearchQuery(query: String) {
        _searchQuery.value = query
    }

    fun toggleFavorite(songId: String) {
        viewModelScope.launch {
            repository.toggleFavorite(songId)
        }
    }

    fun setDarkMode(enabled: Boolean) {
        viewModelScope.launch {
            preferences.setDarkMode(enabled)
        }
    }

    fun setLyricsFontSize(sizeSp: Float) {
        viewModelScope.launch {
            preferences.setLyricsFontSize(sizeSp)
        }
    }
}

fun toBengaliDigits(value: Int): String {
    val map = charArrayOf('০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯')
    return value.toString().map { ch ->
        if (ch in '0'..'9') map[ch - '0'] else ch
    }.joinToString("")
}
