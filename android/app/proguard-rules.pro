# Keep Room database entities and DAOs intact under R8 shrinking
-keep class com.siteshdas.diary.data.model.** { *; }
-keep class com.siteshdas.diary.data.local.** { *; }
-keepclassmembers class * extends androidx.room.RoomDatabase {
    <init>();
}
