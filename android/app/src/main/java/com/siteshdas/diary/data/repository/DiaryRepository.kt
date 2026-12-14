package com.siteshdas.diary.data.repository

import com.siteshdas.diary.data.local.DiaryDao
import com.siteshdas.diary.data.model.CategoryEntity
import com.siteshdas.diary.data.model.CategoryWithCount
import com.siteshdas.diary.data.model.FavoriteEntity
import com.siteshdas.diary.data.model.LyricistEntity
import com.siteshdas.diary.data.model.SongEntity
import kotlinx.coroutines.flow.Flow

class DiaryRepository(private val dao: DiaryDao) {

    fun observeLyricist(): Flow<LyricistEntity?> = dao.observeLyricist()

    fun observeCategoriesWithCount(): Flow<List<CategoryWithCount>> =
        dao.observeCategoriesWithCount()

    fun observeCategoryById(categoryId: String): Flow<CategoryEntity?> =
        dao.observeCategoryById(categoryId)

    fun observeSongsByCategory(categoryId: String): Flow<List<SongEntity>> =
        dao.observeSongsByCategory(categoryId)

    fun observeSongById(songId: String): Flow<SongEntity?> =
        dao.observeSongById(songId)

    fun searchSongsOffline(query: String): Flow<List<SongEntity>> =
        dao.searchSongsOffline(query)

    fun observeFavoriteSongIds(): Flow<List<String>> =
        dao.observeFavoriteSongIds()

    fun observeFavoriteSongs(): Flow<List<SongEntity>> =
        dao.observeFavoriteSongs()

    suspend fun toggleFavorite(songId: String): Boolean {
        return if (dao.isFavorite(songId)) {
            dao.removeFavorite(songId)
            false
        } else {
            dao.addFavorite(
                FavoriteEntity(
                    songId = songId,
                    savedAtEpochMillis = System.currentTimeMillis()
                )
            )
            true
        }
    }
}
