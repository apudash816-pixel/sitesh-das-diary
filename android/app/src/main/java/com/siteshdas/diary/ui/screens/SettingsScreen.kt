package com.siteshdas.diary.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.siteshdas.diary.BuildConfig
import com.siteshdas.diary.R
import com.siteshdas.diary.data.model.LyricistEntity
import com.siteshdas.diary.data.preferences.UserSettings
import com.siteshdas.diary.ui.viewmodel.toBengaliDigits

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SettingsScreen(
    settings: UserSettings,
    lyricist: LyricistEntity?,
    onDarkModeChange: (Boolean) -> Unit,
    onFontSizeChange: (Float) -> Unit,
    onBack: () -> Unit
) {
    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        topBar = {
            TopAppBar(
                title = { Text(text = "সেটিংস ও পরিচিতি") },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                            contentDescription = "ফিরে যান"
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.background
                )
            )
        }
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .verticalScroll(rememberScrollState())
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Light / Dark Mode
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "ডার্ক মোড",
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = "রাতের আরামদায়ক পাঠের জন্য ডার্ক থিম চালু করুন",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Switch(
                        checked = settings.isDarkMode,
                        onCheckedChange = onDarkModeChange
                    )
                }
            }

            // Bengali Font Size Setting
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "বাংলা ফন্টের আকার",
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = "${toBengaliDigits(settings.lyricsFontSizeSp.toInt())} sp",
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.primary
                        )
                    }
                    Slider(
                        value = settings.lyricsFontSizeSp,
                        onValueChange = onFontSizeChange,
                        valueRange = 15f..30f,
                        steps = 14
                    )
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "সিতেশ দাশ ডায়েরি — বাংলা গীতিকবিতার অফলাইন সংকলন।",
                        fontFamily = FontFamily.Serif,
                        fontSize = settings.lyricsFontSizeSp.sp,
                        lineHeight = (settings.lyricsFontSizeSp * 1.7f).sp
                    )
                }
            }

            // About the Lyricist
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = "শিল্পী পরিচিতি (About Artist)",
                        style = MaterialTheme.typography.titleLarge
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        Image(
                            painter = painterResource(id = R.drawable.sitesh_das_portrait),
                            contentDescription = "সিতেশ দাশ",
                            modifier = Modifier
                                .size(68.dp)
                                .clip(CircleShape),
                            contentScale = ContentScale.Fit
                        )
                        Column {
                            Text(
                                text = lyricist?.nameBn ?: "সিতেশ দাশ",
                                style = MaterialTheme.typography.titleMedium
                            )
                            Text(
                                text = lyricist?.titleBn ?: "গীতিকার",
                                style = MaterialTheme.typography.bodyMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                    Text(
                        text = lyricist?.fullBioBn ?: "",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    if (!lyricist?.bioNoticeBn.isNullOrBlank()) {
                        Text(
                            text = lyricist?.bioNoticeBn ?: "",
                            style = MaterialTheme.typography.labelMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            // About the App
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "অ্যাপ সম্পর্কে",
                        style = MaterialTheme.typography.titleLarge
                    )
                    Text(
                        text = "সিতেশ দাশ ডায়েরি · সংস্করণ ${BuildConfig.VERSION_NAME}",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.primary
                    )
                    Text(
                        text = "এই অ্যাপটি সম্পূর্ণ অফলাইন (কোনো ইন্টারনেট অনুমতির প্রয়োজন নেই)। গীতিকার সিতেশ দাশ-এর ৩২০টি মৌলিক গীতিকথা, ১০টি বিভাগ এবং আপনার প্রিয় তালিকা স্থানীয় Room ডেটাবেসে সংরক্ষিত থাকে।",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }
    }
}
