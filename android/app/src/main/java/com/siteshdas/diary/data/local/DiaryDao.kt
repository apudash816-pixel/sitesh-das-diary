package com.siteshdas.diary.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.siteshdas.diary.data.model.CategoryEntity
import com.siteshdas.diary.data.model.CategoryWithCount
import com.siteshdas.diary.data.model.FavoriteEntity
import com.siteshdas.diary.data.model.LyricistEntity
import com.siteshdas.diary.data.model.SongEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface DiaryDao {

    @Query("SELECT * FROM lyricist_profile LIMIT 1")
    fun observeLyricist(): Flow<LyricistEntity?>

    @Query(
        """
        SELECT c.id, c.nameBn, c.nameEn, c.descriptionBn, c.sortOrder,
               COUNT(s.id) AS songCount
        FROM categories c
        LEFT JOIN songs s ON c.id = s.categoryId
        GROUP BY c.id
        ORDER BY c.sortOrder ASC
        """
    )
    fun observeCategoriesWithCount(): Flow<List<CategoryWithCount>>

    @Query("SELECT * FROM categories WHERE id = :categoryId LIMIT 1")
    fun observeCategoryById(categoryId: String): Flow<CategoryEntity?>

    @Query("SELECT * FROM songs WHERE categoryId = :categoryId ORDER BY serialBn ASC, titleBn ASC")
    fun observeSongsByCategory(categoryId: String): Flow<List<SongEntity>>

    @Query("SELECT * FROM songs WHERE id = :songId LIMIT 1")
    fun observeSongById(songId: String): Flow<SongEntity?>

    @Query(
        """
        SELECT s.* FROM songs s
        INNER JOIN categories c ON s.categoryId = c.id
        WHERE s.titleBn LIKE '%' || :query || '%'
           OR s.titleEn LIKE '%' || :query || '%'
           OR c.nameBn LIKE '%' || :query || '%'
           OR c.nameEn LIKE '%' || :query || '%'
           OR s.lyricsBn LIKE '%' || :query || '%'
        ORDER BY CASE WHEN s.titleBn LIKE '%' || :query || '%' THEN 0 ELSE 1 END,
                 s.titleBn ASC
        """
    )
    fun searchSongsOffline(query: String): Flow<List<SongEntity>>

    @Query("SELECT songId FROM favorites ORDER BY savedAtEpochMillis DESC")
    fun observeFavoriteSongIds(): Flow<List<String>>

    @Query(
        """
        SELECT s.* FROM songs s
        INNER JOIN favorites f ON s.id = f.songId
        ORDER BY f.savedAtEpochMillis DESC
        """
    )
    fun observeFavoriteSongs(): Flow<List<SongEntity>>

    @Query("SELECT EXISTS(SELECT 1 FROM favorites WHERE songId = :songId)")
    suspend fun isFavorite(songId: String): Boolean

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun addFavorite(favorite: FavoriteEntity)

    @Query("DELETE FROM favorites WHERE songId = :songId")
    suspend fun removeFavorite(songId: String)

    @Query("SELECT COUNT(*) FROM songs")
    suspend fun getSongCount(): Int

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertLyricist(lyricist: LyricistEntity)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertCategories(categories: List<CategoryEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertSongs(songs: List<SongEntity>)
}
