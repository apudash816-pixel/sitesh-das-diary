package com.siteshdas.diary.ui.navigation

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.siteshdas.diary.ui.screens.CategoryScreen
import com.siteshdas.diary.ui.screens.FavoritesScreen
import com.siteshdas.diary.ui.screens.HomeScreen
import com.siteshdas.diary.ui.screens.LyricsScreen
import com.siteshdas.diary.ui.screens.SearchScreen
import com.siteshdas.diary.ui.screens.SettingsScreen
import com.siteshdas.diary.ui.viewmodel.DiaryViewModel

private object Routes {
    const val HOME = "home"
    const val CATEGORY = "category/{categoryId}"
    const val LYRICS = "lyrics/{songId}"
    const val SEARCH = "search"
    const val FAVORITES = "favorites"
    const val SETTINGS = "settings"

    fun category(categoryId: String) = "category/$categoryId"
    fun lyrics(songId: String) = "lyrics/$songId"
}

@Composable
fun DiaryNavGraph(viewModel: DiaryViewModel) {
    val navController = rememberNavController()

    val lyricist by viewModel.lyricist.collectAsStateWithLifecycle()
    val categories by viewModel.categories.collectAsStateWithLifecycle()
    val favoriteIds by viewModel.favoriteSongIds.collectAsStateWithLifecycle()
    val favoriteSongs by viewModel.favoriteSongs.collectAsStateWithLifecycle()
    val settings by viewModel.settings.collectAsStateWithLifecycle()
    val searchQuery by viewModel.searchQuery.collectAsStateWithLifecycle()
    val searchResults by viewModel.searchResults.collectAsStateWithLifecycle()

    NavHost(
        navController = navController,
        startDestination = Routes.HOME
    ) {
        composable(Routes.HOME) {
            HomeScreen(
                lyricist = lyricist,
                categories = categories,
                favoriteCount = favoriteIds.size,
                onSelectCategory = { categoryId ->
                    navController.navigate(Routes.category(categoryId))
                },
                onOpenSearch = { navController.navigate(Routes.SEARCH) },
                onOpenFavorites = { navController.navigate(Routes.FAVORITES) },
                onOpenSettings = { navController.navigate(Routes.SETTINGS) }
            )
        }

        composable(
            route = Routes.CATEGORY,
            arguments = listOf(navArgument("categoryId") { type = NavType.StringType })
        ) { backStackEntry ->
            val categoryId = backStackEntry.arguments?.getString("categoryId").orEmpty()
            val categoryFlow = remember(categoryId) { viewModel.observeCategory(categoryId) }
            val songsFlow = remember(categoryId) { viewModel.observeSongsByCategory(categoryId) }
            val category by categoryFlow.collectAsStateWithLifecycle(initialValue = null)
            val songs by songsFlow.collectAsStateWithLifecycle(initialValue = emptyList())

            CategoryScreen(
                category = category,
                songs = songs,
                favoriteIds = favoriteIds,
                onBack = { navController.popBackStack() },
                onSelectSong = { songId -> navController.navigate(Routes.lyrics(songId)) },
                onToggleFavorite = viewModel::toggleFavorite
            )
        }

        composable(
            route = Routes.LYRICS,
            arguments = listOf(navArgument("songId") { type = NavType.StringType })
        ) { backStackEntry ->
            val songId = backStackEntry.arguments?.getString("songId").orEmpty()
            val songFlow = remember(songId) { viewModel.observeSong(songId) }
            val song by songFlow.collectAsStateWithLifecycle(initialValue = null)
            val categoryId = song?.categoryId.orEmpty()
            val categoryFlow = remember(categoryId) { viewModel.observeCategory(categoryId) }
            val category by categoryFlow.collectAsStateWithLifecycle(initialValue = null)

            LyricsScreen(
                song = song,
                category = category,
                isFavorite = favoriteIds.contains(songId),
                fontSizeSp = settings.lyricsFontSizeSp,
                onChangeFontSize = viewModel::setLyricsFontSize,
                onToggleFavorite = { viewModel.toggleFavorite(songId) },
                onBack = { navController.popBackStack() }
            )
        }

        composable(Routes.SEARCH) {
            SearchScreen(
                query = searchQuery,
                results = searchResults,
                favoriteIds = favoriteIds,
                onQueryChange = viewModel::updateSearchQuery,
                onSelectSong = { songId -> navController.navigate(Routes.lyrics(songId)) },
                onToggleFavorite = viewModel::toggleFavorite,
                onBack = { navController.popBackStack() }
            )
        }

        composable(Routes.FAVORITES) {
            FavoritesScreen(
                favoriteSongs = favoriteSongs,
                onSelectSong = { songId -> navController.navigate(Routes.lyrics(songId)) },
                onToggleFavorite = viewModel::toggleFavorite,
                onBack = { navController.popBackStack() }
            )
        }

        composable(Routes.SETTINGS) {
            SettingsScreen(
                settings = settings,
                lyricist = lyricist,
                onDarkModeChange = viewModel::setDarkMode,
                onFontSizeChange = viewModel::setLyricsFontSize,
                onBack = { navController.popBackStack() }
            )
        }
    }
}
