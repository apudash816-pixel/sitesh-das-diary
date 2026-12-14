package com.siteshdas.diary

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.siteshdas.diary.ui.navigation.DiaryNavGraph
import com.siteshdas.diary.ui.theme.SiteshDasDiaryTheme
import com.siteshdas.diary.ui.viewmodel.DiaryViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val viewModel: DiaryViewModel = viewModel()
            val settings by viewModel.settings.collectAsStateWithLifecycle()

            SiteshDasDiaryTheme(darkTheme = settings.isDarkMode) {
                DiaryNavGraph(viewModel = viewModel)
            }
        }
    }
}
