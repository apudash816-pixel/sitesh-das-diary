package com.siteshdas.diary.data.model

import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(tableName = "lyricist_profile")
data class LyricistEntity(
    @PrimaryKey val id: String,
    val nameBn: String,
    val nameEn: String,
    val titleBn: String,
    val shortBioBn: String,
    val fullBioBn: String,
    val bioNoticeBn: String
)

@Entity(tableName = "categories")
data class CategoryEntity(
    @PrimaryKey val id: String,
    val nameBn: String,
    val nameEn: String,
    val descriptionBn: String,
    val sortOrder: Int
)

@Entity(
    tableName = "songs",
    foreignKeys = [
        ForeignKey(
            entity = CategoryEntity::class,
            parentColumns = ["id"],
            childColumns = ["categoryId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index(value = ["categoryId"]), Index(value = ["titleBn"])]
)
data class SongEntity(
    @PrimaryKey val id: String,
    val categoryId: String,
    val titleBn: String,
    val titleEn: String,
    val lyricistNameBn: String,
    val lyricsBn: String,
    val isSamplePlaceholder: Boolean,
    val sampleNoteBn: String,
    val serialBn: String
)

@Entity(
    tableName = "favorites",
    foreignKeys = [
        ForeignKey(
            entity = SongEntity::class,
            parentColumns = ["id"],
            childColumns = ["songId"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index(value = ["songId"], unique = true)]
)
data class FavoriteEntity(
    @PrimaryKey val songId: String,
    val savedAtEpochMillis: Long
)

data class CategoryWithCount(
    val id: String,
    val nameBn: String,
    val nameEn: String,
    val descriptionBn: String,
    val sortOrder: Int,
    val songCount: Int
)
