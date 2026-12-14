package com.siteshdas.diary.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val ForestGreen = Color(0xFF113A22)
val ForestGreenDark = Color(0xFF2F7D4F)
val CrimsonAccent = Color(0xFFA81B18)
val CrimsonAccentLight = Color(0xFFF06C68)
val ParchmentLight = Color(0xFFFAF6EE)
val ParchmentSurface = Color(0xFFFFFFFF)
val InkLight = Color(0xFF142219)
val MutedLight = Color(0xFF54675B)
val NightCanvas = Color(0xFF0D1511)
val NightSurface = Color(0xFF14201A)
val WarmIvoryDark = Color(0xFFEDE8DC)
val MutedDark = Color(0xFF9BB0A3)

private val DiaryLightColorScheme = lightColorScheme(
    primary = ForestGreen,
    onPrimary = ParchmentLight,
    primaryContainer = Color(0xFFEBF1EC),
    onPrimaryContainer = ForestGreen,
    secondary = CrimsonAccent,
    onSecondary = Color.White,
    background = ParchmentLight,
    onBackground = InkLight,
    surface = ParchmentSurface,
    onSurface = InkLight,
    surfaceVariant = Color(0xFFF1ECE1),
    onSurfaceVariant = MutedLight,
    outline = Color(0x26113A22)
)

private val DiaryDarkColorScheme = darkColorScheme(
    primary = ForestGreenDark,
    onPrimary = Color.White,
    primaryContainer = Color(0xFF1C2D24),
    onPrimaryContainer = Color(0xFFA3D9B5),
    secondary = CrimsonAccentLight,
    onSecondary = Color(0xFF2B0807),
    background = NightCanvas,
    onBackground = WarmIvoryDark,
    surface = NightSurface,
    onSurface = WarmIvoryDark,
    surfaceVariant = Color(0xFF1C2D24),
    onSurfaceVariant = MutedDark,
    outline = Color(0x22FFFFFF)
)

private val DiaryTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 30.sp,
        lineHeight = 38.sp
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 24.sp,
        lineHeight = 32.sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 20.sp,
        lineHeight = 28.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 17.sp,
        lineHeight = 24.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp,
        lineHeight = 24.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 21.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp
    )
)

@Composable
fun SiteshDasDiaryTheme(
    darkTheme: Boolean,
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DiaryDarkColorScheme else DiaryLightColorScheme,
        typography = DiaryTypography,
        content = content
    )
}
