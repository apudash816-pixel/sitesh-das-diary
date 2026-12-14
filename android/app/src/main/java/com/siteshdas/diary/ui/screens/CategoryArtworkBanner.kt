package com.siteshdas.diary.ui.screens

import androidx.annotation.DrawableRes
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import com.siteshdas.diary.R

@DrawableRes
private fun categoryDrawableResOrNull(categoryId: String): Int? = when (categoryId) {
    "lokenath" -> R.drawable.cat_lokenath
    "kirtan-guru" -> R.drawable.cat_kirtan_guru
    "dhamail" -> R.drawable.cat_dhamail
    "bicched" -> R.drawable.cat_bicched
    "sanyas-kirtan" -> R.drawable.cat_sanyas_kirtan
    "regional" -> R.drawable.cat_regional
    else -> null
}

@Composable
fun CategoryArtworkBanner(
    categoryId: String,
    titleBn: String,
    modifier: Modifier = Modifier
) {
    val drawableRes = categoryDrawableResOrNull(categoryId)
    if (drawableRes != null) {
        Image(
            painter = painterResource(id = drawableRes),
            contentDescription = "$titleBn — গানের বিভাগের ছবি",
            modifier = modifier,
            contentScale = ContentScale.Crop
        )
    } else {
        val gradientColors = when (categoryId) {
            "dehatattva" -> listOf(Color(0xFF0E2A22), Color(0xFF1B4D3A), Color(0xFF463522))
            "khed" -> listOf(Color(0xFF1B1E38), Color(0xFF5D2B3D), Color(0xFFB86246))
            "ma-smarane" -> listOf(Color(0xFF4A1619), Color(0xFF8F2D24), Color(0xFF3B1A12))
            "oli-smarane" -> listOf(Color(0xFF091D1A), Color(0xFF123C34), Color(0xFF1E352A))
            else -> listOf(Color(0xFF113A22), Color(0xFF1D5435), Color(0xFF0E2818))
        }
        val accentGold = Color(0xFFFBE29D)

        Box(
            modifier = modifier.background(
                brush = Brush.verticalGradient(colors = gradientColors)
            )
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val cx = size.width * 0.5f
                val cy = size.height * 0.48f
                val radius = size.minDimension * 0.34f

                drawCircle(
                    brush = Brush.radialGradient(
                        colors = listOf(
                            accentGold.copy(alpha = 0.42f),
                            Color.Transparent
                        ),
                        center = Offset(cx, cy),
                        radius = radius * 1.65f
                    ),
                    radius = radius * 1.65f,
                    center = Offset(cx, cy)
                )

                drawCircle(
                    color = accentGold.copy(alpha = 0.42f),
                    radius = radius,
                    center = Offset(cx, cy),
                    style = Stroke(width = 2.5f)
                )

                when (categoryId) {
                    "ma-smarane" -> {
                        val flamePath = Path().apply {
                            moveTo(cx, cy - radius * 0.62f)
                            quadraticTo(
                                cx + radius * 0.42f,
                                cy,
                                cx,
                                cy + radius * 0.48f
                            )
                            quadraticTo(
                                cx - radius * 0.42f,
                                cy,
                                cx,
                                cy - radius * 0.62f
                            )
                            close()
                        }
                        drawPath(flamePath, color = Color(0xFFFFD875))
                    }
                    "oli-smarane" -> {
                        val domePath = Path().apply {
                            moveTo(cx - radius * 0.72f, cy + radius * 0.45f)
                            quadraticTo(cx, cy - radius * 0.85f, cx + radius * 0.72f, cy + radius * 0.45f)
                            close()
                        }
                        drawPath(domePath, color = accentGold.copy(alpha = 0.78f))
                    }
                    "khed" -> {
                        drawLine(
                            color = accentGold,
                            start = Offset(cx - radius * 0.85f, cy + radius * 0.28f),
                            end = Offset(cx + radius * 0.85f, cy - radius * 0.28f),
                            strokeWidth = 9f
                        )
                        drawCircle(
                            color = Color(0xFFFFE082),
                            radius = radius * 0.22f,
                            center = Offset(cx - radius * 0.45f, cy - radius * 0.22f)
                        )
                    }
                    else -> {
                        // Dehatattva open golden cage & soaring crescent
                        drawCircle(
                            color = Color(0xFFFFF1C9),
                            radius = radius * 0.34f,
                            center = Offset(cx + radius * 0.22f, cy - radius * 0.16f)
                        )
                        drawCircle(
                            color = gradientColors[1],
                            radius = radius * 0.29f,
                            center = Offset(cx + radius * 0.34f, cy - radius * 0.24f)
                        )
                    }
                }
            }
        }
    }
}
