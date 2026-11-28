# Builds the splash image and launcher icons from the eagle-head logo.
#
#   powershell -ExecutionPolicy Bypass -File scripts/build-app-images.ps1
#
# Source: assets/images/logo.png (black eagle head on transparent). It is
# trimmed, recolored to white, and placed inside the central 2/3 of a
# 1024x1024 canvas, because Android crops splash icons and adaptive icons to
# a circle. Uses Windows' built-in System.Drawing, so nothing to install.
#
# Writes (originals such as logo-splash.png are left unchanged):
#   assets/images/logo-splash-text.png          eagle + "Bigkas", transparent
#   assets/images/bigkas-icon-foreground-v2.png  white eagle, transparent
#   assets/images/bigkas-icon-monochrome-v2.png  white eagle, transparent
#   assets/images/bigkas-icon-v2.png             white eagle on #410FA3, opaque

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class BigkasImg {
  static byte[] Bytes(Bitmap b, out int stride) {
    var d = b.LockBits(new Rectangle(0, 0, b.Width, b.Height), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
    stride = d.Stride;
    var a = new byte[stride * b.Height];
    Marshal.Copy(d.Scan0, a, 0, a.Length);
    b.UnlockBits(d);
    return a;
  }
  // Bounding box of pixels with alpha above the threshold.
  public static Rectangle Trim(Bitmap b, int threshold) {
    int stride; var a = Bytes(b, out stride);
    int x0 = b.Width, y0 = b.Height, x1 = -1, y1 = -1;
    for (int y = 0; y < b.Height; y++)
      for (int x = 0; x < b.Width; x++)
        if (a[y * stride + x * 4 + 3] > threshold) {
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
        }
    return Rectangle.FromLTRB(x0, y0, x1 + 1, y1 + 1);
  }
  // Largest distance from the image center to a pixel that differs from the
  // background (alpha > 16 when transparent, or not the background color).
  public static double MaxRadius(Bitmap b, bool opaque, Color bg) {
    int stride; var a = Bytes(b, out stride);
    double cx = b.Width / 2.0, cy = b.Height / 2.0, m = 0;
    for (int y = 0; y < b.Height; y++)
      for (int x = 0; x < b.Width; x++) {
        int i = y * stride + x * 4;
        bool ink = opaque
          ? Math.Abs(a[i + 2] - bg.R) + Math.Abs(a[i + 1] - bg.G) + Math.Abs(a[i] - bg.B) > 48
          : a[i + 3] > 16;
        if (ink) { double dx = x + 0.5 - cx, dy = y + 0.5 - cy; double r = Math.Sqrt(dx * dx + dy * dy); if (r > m) m = r; }
      }
    return m;
  }
}
"@

$root = Split-Path -Parent $PSScriptRoot
$img = Join-Path $root "assets\images"
$size = 1024
$purple = [System.Drawing.Color]::FromArgb(255, 0x41, 0x0F, 0xA3)

# Load the eagle and crop to its drawn area.
$src = [System.Drawing.Bitmap]::FromFile((Join-Path $img "logo.png"))
$box = [BigkasImg]::Trim($src, 8)
Write-Host "Eagle source: logo.png $($src.Width)x$($src.Height), trimmed to $($box.Width)x$($box.Height)"

# Draws every pixel of the eagle in white, keeping its alpha (anti-aliasing).
$white = New-Object System.Drawing.Imaging.ImageAttributes
$cm = New-Object System.Drawing.Imaging.ColorMatrix
$cm.Matrix00 = 0; $cm.Matrix11 = 0; $cm.Matrix22 = 0
$cm.Matrix40 = 1; $cm.Matrix41 = 1; $cm.Matrix42 = 1
$white.SetColorMatrix($cm)

function New-Canvas([bool]$opaque) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = "AntiAlias"
  $g.InterpolationMode = "HighQualityBicubic"
  $g.PixelOffsetMode = "HighQuality"
  $g.CompositingQuality = "HighQuality"
  if ($opaque) { $g.Clear($purple) } else { $g.Clear([System.Drawing.Color]::Transparent) }
  return @($bmp, $g)
}

# Eagle scaled to $width, top-left at ($x, $y). Returns its height.
function Draw-Eagle($g, [double]$x, [double]$y, [double]$width) {
  $h = $width * $box.Height / $box.Width
  $dest = New-Object System.Drawing.Rectangle ([int][math]::Round($x)), ([int][math]::Round($y)), ([int][math]::Round($width)), ([int][math]::Round($h))
  $g.DrawImage($src, $dest, $box.X, $box.Y, $box.Width, $box.Height, [System.Drawing.GraphicsUnit]::Pixel, $white)
  return $h
}

function Save-Checked($bmp, $g, [string]$name, [bool]$opaque) {
  $g.Dispose()
  $path = Join-Path $img $name
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $r = [BigkasImg]::MaxRadius($bmp, $opaque, $purple)
  $limit = $size / 3  # circle with 2/3 of the width as its diameter
  $ok = if ($r -le $limit) { "inside" } else { "OUTSIDE" }
  Write-Host ("{0}: farthest ink {1:N0}px from center, safe circle {2:N0}px -> {3}" -f $name, $r, $limit, $ok)
  $bmp.Dispose()
}

# --- Splash: eagle with "Bigkas" under it ---------------------------------
$eagleW = 560.0
$eagleH = $eagleW * $box.Height / $box.Width
$gap = 30.0
$textW = $eagleW * 0.38

# Outline the word, then scale it so its drawn width is $textW.
$font = New-Object System.Drawing.FontFamily "Arial"
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$path.AddString("Bigkas", $font, [int][System.Drawing.FontStyle]::Bold, 100, (New-Object System.Drawing.PointF 0, 0), [System.Drawing.StringFormat]::GenericTypographic)
$tb = $path.GetBounds()
$scale = $textW / $tb.Width
$textH = $tb.Height * $scale

$top = ($size - ($eagleH + $gap + $textH)) / 2
$c = New-Canvas $false; $bmp = $c[0]; $g = $c[1]
[void](Draw-Eagle $g (($size - $eagleW) / 2) $top $eagleW)
$m = New-Object System.Drawing.Drawing2D.Matrix
$m.Translate(-$tb.X, -$tb.Y)
$m.Scale($scale, $scale, [System.Drawing.Drawing2D.MatrixOrder]::Append)
$m.Translate(($size - $textW) / 2, $top + $eagleH + $gap, [System.Drawing.Drawing2D.MatrixOrder]::Append)
$path.Transform($m)
$g.FillPath([System.Drawing.Brushes]::White, $path)
Write-Host ("Splash: eagle {0:N0}x{1:N0}, text {2:N0}x{3:N0} (Arial Bold)" -f $eagleW, $eagleH, $textW, $textH)
Save-Checked $bmp $g "logo-splash-text.png" $false

# --- Adaptive icon foreground + monochrome (white eagle, transparent) -----
$iconW = 580.0
foreach ($name in "bigkas-icon-foreground-v2.png", "bigkas-icon-monochrome-v2.png") {
  $c = New-Canvas $false; $bmp = $c[0]; $g = $c[1]
  $h = $iconW * $box.Height / $box.Width
  [void](Draw-Eagle $g (($size - $iconW) / 2) (($size - $h) / 2) $iconW)
  Save-Checked $bmp $g $name $false
}

# --- Legacy / iOS icon (white eagle on solid purple) ----------------------
$c = New-Canvas $true; $bmp = $c[0]; $g = $c[1]
$h = $iconW * $box.Height / $box.Width
[void](Draw-Eagle $g (($size - $iconW) / 2) (($size - $h) / 2) $iconW)
Save-Checked $bmp $g "bigkas-icon-v2.png" $true

$src.Dispose()
