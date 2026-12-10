Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot
$src = Join-Path $root 'source\assets'; $out = Join-Path $root 'static\img'
$jpg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
function Convert-Image($in, $name, $cx, $cy, $cw, $ch, $w, $h, $png) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $in))
  if (-not $cw) { $cx = 0; $cy = 0; $cw = $img.Width; $ch = $img.Height }
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
  if (-not $png) { $g.Clear([System.Drawing.Color]::White) }
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $w, $h), $cx, $cy, $cw, $ch, 'Pixel')
  $dest = Join-Path $out $name
  if ($png) { $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png) }
  else {
    $p = New-Object System.Drawing.Imaging.EncoderParameters 1
    $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]82)
    $bmp.Save($dest, $jpg, $p)
  }
  $g.Dispose(); $bmp.Dispose(); $img.Dispose()
}
Convert-Image 'Banner-1-1600w.jpg' 'hero.jpg' 200 0 1200 800 1200 800
Convert-Image 'Banner-1-1600w.jpg' 'keys.jpg' 556 60 440 440 600 600
Convert-Image 'Banner-1-1600w.jpg' 'handshake.jpg' 640 380 420 420 600 600
Convert-Image 'Banner-1-1600w.jpg' 'og.jpg' 200 85 1200 630 1200 630
foreach ($p in @(@('home-loan-01.jpg','home-loan'),@('personal-loan-02.jpg','personal-loan'),@('car-loan-02.jpg','car-loan'),@('equipment-loan-01.jpg','equipment-loan'),@('business-loan-03.jpg','business-loan'),@('commercial-loan-01.jpg','commercial-loan'))) {
  $i = [System.Drawing.Image]::FromFile((Join-Path $src $p[0])); $w = $i.Width; $h = $i.Height; $i.Dispose()
  Convert-Image $p[0] "$($p[1]).jpg" 0 0 $w $h $w $h
}
Convert-Image 'Sathya-Daggumalli.jpg' 'sathya.jpg' 0 0 0 0 112 112
Convert-Image 'Venkata-Subramanian.jpg' 'venkata.jpg' 0 0 0 0 112 112
Convert-Image 'Mageshwaran-Irulappan.jpg' 'mageshwaran.jpg' 0 0 0 0 112 112
Convert-Image 'Inese-Hayward.png' 'inese.jpg' 0 0 0 0 112 112
Convert-Image 'Hardee-logo-dark.png' 'logo.png' 0 0 0 0 400 100 $true
Convert-Image 'Hardee-logo-light.png' 'logo-light.png' 0 0 0 0 400 100 $true
Convert-Image 'hardee-circle.png' 'icon.png' 0 0 0 0 180 180 $true
