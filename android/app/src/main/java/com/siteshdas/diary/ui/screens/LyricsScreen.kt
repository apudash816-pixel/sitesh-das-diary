package com.siteshdas.diary.ui.screens

import android.content.Intent
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ContentCopy
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Remove
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.outlined.FavoriteBorder
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.siteshdas.diary.R
import com.siteshdas.diary.data.model.CategoryEntity
import com.siteshdas.diary.data.model.SongEntity
import com.siteshdas.diary.ui.viewmodel.toBengaliDigits
import kotlinx.coroutines.launch

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun LyricsScreen(
    song: SongEntity?,
    category: CategoryEntity?,
    isFavorite: Boolean,
    fontSizeSp: Float,
    onChangeFontSize: (Float) -> Unit,
    onToggleFavorite: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val clipboard = LocalClipboardManager.current
    val snackbarHostState = remember { SnackbarHostState() }
    val coroutineScope = rememberCoroutineScope()

    val stanzas = remember(song) {
        song?.lyricsBn
            ?.replace("\r\n", "\n")
            ?.split(Regex("\\n{2,}"))
            ?.map { block ->
                block.lines().map { it.trim() }.filter { it.isNotEmpty() }.joinToString("\n")
            }
            ?.filter { it.isNotEmpty() }
            ?: emptyList()
    }

    val formattedText = remember(song, category) {
        if (song == null) ""
        else buildString {
            appendLine(song.titleBn)
            appendLine("গীতিকার: ${song.lyricistNameBn}")
            if (category != null) appendLine("বিভাগ: ${category.nameBn}")
            appendLine()
            appendLine(song.lyricsBn.ifBlank { "গীতিকথা এখনো যুক্ত করা হয়নি।" })
            appendLine()
            append("— সিতেশ দাশ ডায়েরি")
        }
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        snackbarHost = { SnackbarHost(snackbarHostState) },
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = category?.nameBn ?: "গীতিকথা",
                        style = MaterialTheme.typography.titleMedium
                    )
                },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                            contentDescription = "ফিরে যান"
                        )
                    }
                },
                actions = {
                    if (song != null) {
                        IconButton(
                            onClick = { onChangeFontSize((fontSizeSp - 1f).coerceAtLeast(14f)) },
                            enabled = fontSizeSp > 14f
                        ) {
                            Icon(Icons.Filled.Remove, contentDescription = "ফন্ট ছোট করুন")
                        }
                        Text(
                            text = toBengaliDigits(fontSizeSp.toInt()),
                            style = MaterialTheme.typography.labelMedium
                        )
                        IconButton(
                            onClick = { onChangeFontSize((fontSizeSp + 1f).coerceAtMost(30f)) },
                            enabled = fontSizeSp < 30f
                        ) {
                            Icon(Icons.Filled.Add, contentDescription = "ফন্ট বড় করুন")
                        }
                        IconButton(
                            onClick = {
                                clipboard.setText(AnnotatedString(formattedText))
                                coroutineScope.launch {
                                    snackbarHostState.showSnackbar("গীতিকথা কপি করা হয়েছে")
                                }
                            }
                        ) {
                            Icon(Icons.Filled.ContentCopy, contentDescription = "কপি")
                        }
                        IconButton(
                            onClick = {
                                val shareIntent = Intent(Intent.ACTION_SEND).apply {
                                    type = "text/plain"
                                    putExtra(Intent.EXTRA_SUBJECT, song.titleBn)
                                    putExtra(Intent.EXTRA_TEXT, formattedText)
                                }
                                context.startActivity(
                                    Intent.createChooser(shareIntent, "গীতিকথা শেয়ার করুন")
                                )
                            }
                        ) {
                            Icon(Icons.Filled.Share, contentDescription = "শেয়ার")
                        }
                        IconButton(onClick = onToggleFavorite) {
                            Icon(
                                imageVector = if (isFavorite) Icons.Filled.Favorite else Icons.Outlined.FavoriteBorder,
                                contentDescription = if (isFavorite) "প্রিয় থেকে সরান" else "প্রিয়তে সংরক্ষণ করুন",
                                tint = if (isFavorite) {
                                    MaterialTheme.colorScheme.secondary
                                } else {
                                    MaterialTheme.colorScheme.onSurface
                                }
                            )
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.background
                )
            )
        }
    ) { innerPadding ->
        if (song == null) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
                    .padding(24.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "গানটি স্থানীয় ডেটাবেসে খুঁজে পাওয়া যায়নি।",
                    style = MaterialTheme.typography.bodyLarge
                )
            }
            return@Scaffold
        }

        val goldAccent = Color(0xFF9B7A3B)

        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 12.dp, vertical = 8.dp)
        ) {
            // Compact Manuscript Folio with Every Stanza Styled Uniformly
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                border = BorderStroke(1.dp, goldAccent.copy(alpha = 0.3f))
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 14.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Text(
                        text = buildString {
                            if (category != null) append("${category.nameBn} · ")
                            append("গীতিকার: ${song.lyricistNameBn}")
                        },
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.secondary,
                        textAlign = TextAlign.Center
                    )

                    Text(
                        text = song.titleBn,
                        style = MaterialTheme.typography.titleLarge,
                        color = MaterialTheme.colorScheme.primary,
                        textAlign = TextAlign.Center
                    )

                    HorizontalDivider(color = goldAccent.copy(alpha = 0.22f))

                    if (stanzas.isEmpty()) {
                        Text(
                            text = "এই গানের গীতিকথা এখনো যুক্ত করা হয়নি।",
                            style = MaterialTheme.typography.bodyLarge,
                            textAlign = TextAlign.Center
                        )
                    } else {
                        stanzas.forEach { stanza ->
                            Card(
                                shape = RoundedCornerShape(16.dp),
                                colors = CardDefaults.cardColors(
                                    containerColor = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.78f)
                                ),
                                border = BorderStroke(1.dp, goldAccent.copy(alpha = 0.26f)),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(
                                    text = stanza,
                                    fontFamily = FontFamily.Serif,
                                    fontWeight = FontWeight.SemiBold,
                                    fontSize = fontSizeSp.sp,
                                    lineHeight = (fontSizeSp * 1.62f).sp,
                                    color = MaterialTheme.colorScheme.primary,
                                    textAlign = TextAlign.Center,
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(horizontal = 14.dp, vertical = 12.dp)
                                )
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    HorizontalDivider(color = goldAccent.copy(alpha = 0.2f))

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        modifier = Modifier.padding(top = 4.dp)
                    ) {
                        Image(
                            painter = painterResource(id = R.drawable.sitesh_das_portrait),
                            contentDescription = song.lyricistNameBn,
                            modifier = Modifier
                                .size(36.dp)
                                .clip(CircleShape),
                            contentScale = ContentScale.Fit
                        )
                        Column {
                            Text(
                                text = song.lyricistNameBn,
                                style = MaterialTheme.typography.titleMedium,
                                color = MaterialTheme.colorScheme.primary
                            )
                            Text(
                                text = "সিতেশ দাশ ডায়েরি · অফলাইন সংকলন",
                                style = MaterialTheme.typography.labelMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
        }
    }
}
