package com.siteshdas.diary.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import com.siteshdas.diary.data.model.CategoryEntity
import com.siteshdas.diary.data.model.FavoriteEntity
import com.siteshdas.diary.data.model.LyricistEntity
import com.siteshdas.diary.data.model.SongEntity
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

@Database(
    entities = [
        LyricistEntity::class,
        CategoryEntity::class,
        SongEntity::class,
        FavoriteEntity::class
    ],
    version = 4,
    exportSchema = false
)
abstract class DiaryDatabase : RoomDatabase() {

    abstract fun diaryDao(): DiaryDao

    companion object {
        @Volatile
        private var INSTANCE: DiaryDatabase? = null

        fun getInstance(context: Context): DiaryDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    DiaryDatabase::class.java,
                    "sitesh_das_diary.db"
                )
                    .fallbackToDestructiveMigration()
                    .build()
                    .also { INSTANCE = it }
            }
        }

        /**
         * Seeds Room from bundled local asset assets/sitesh_das_diary.json on first launch.
         * Completely offline with zero network calls.
         */
        suspend fun ensureSeeded(context: Context, database: DiaryDatabase) =
            withContext(Dispatchers.IO) {
                val dao = database.diaryDao()
                if (dao.getSongCount() > 0) return@withContext

                val jsonString = context.assets
                    .open("sitesh_das_diary.json")
                    .bufferedReader(Charsets.UTF_8)
                    .use { it.readText() }

                val root = JSONObject(jsonString)

                val lyricistObj = root.getJSONObject("lyricist")
                val lyricist = LyricistEntity(
                    id = lyricistObj.getString("id"),
                    nameBn = lyricistObj.getString("nameBn"),
                    nameEn = lyricistObj.getString("nameEn"),
                    titleBn = lyricistObj.getString("titleBn"),
                    shortBioBn = lyricistObj.getString("shortBioBn"),
                    fullBioBn = lyricistObj.getString("fullBioBn"),
                    bioNoticeBn = lyricistObj.getString("bioNoticeBn")
                )

                val categoriesArray = root.getJSONArray("categories")
                val categories = buildList {
                    for (i in 0 until categoriesArray.length()) {
                        val item = categoriesArray.getJSONObject(i)
                        add(
                            CategoryEntity(
                                id = item.getString("id"),
                                nameBn = item.getString("nameBn"),
                                nameEn = item.getString("nameEn"),
                                descriptionBn = item.getString("descriptionBn"),
                                sortOrder = item.getInt("order")
                            )
                        )
                    }
                }

                val songsArray = root.getJSONArray("songs")
                val songs = buildList {
                    for (i in 0 until songsArray.length()) {
                        val item = songsArray.getJSONObject(i)
                        add(
                            SongEntity(
                                id = item.getString("id"),
                                categoryId = item.getString("categoryId"),
                                titleBn = item.getString("titleBn"),
                                titleEn = item.getString("titleEn"),
                                lyricistNameBn = item.getString("lyricistNameBn"),
                                lyricsBn = item.getString("lyricsBn"),
                                isSamplePlaceholder = item.optBoolean("isSamplePlaceholder", true),
                                sampleNoteBn = item.optString("sampleNoteBn", ""),
                                serialBn = item.optString("serialBn", "")
                            )
                        )
                    }
                }

                dao.upsertLyricist(lyricist)
                dao.upsertCategories(categories)
                dao.upsertSongs(songs)
            }
    }
}
