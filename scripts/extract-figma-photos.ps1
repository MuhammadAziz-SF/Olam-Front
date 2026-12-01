# The supplied Figma ZIP contains a 2x export of the Homepage frame, but no
# individual photo exports. These crops are temporary display assets.
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $root 'figma/Homepage.png'
$target = Join-Path $root 'public/figma'
New-Item -ItemType Directory -Path $target -Force | Out-Null
$bitmap = [System.Drawing.Bitmap]::new($source)
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
$parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new([System.Drawing.Imaging.Encoder]::Quality, [long]90)

# Coordinates are based on the Figma Homepage frame (1600 x 5994), exported at 2x.
$photos = @(
  @{ name = 'hero-doctor.jpg'; x = 706; y = 144; w = 798; h = 555 },
  @{ name = 'mri-scanner.jpg'; x = 547; y = 990; w = 336; h = 336 },
  @{ name = 'service-mri.jpg'; x = 96; y = 1635; w = 370; h = 215 },
  @{ name = 'article-mri.jpg'; x = 96; y = 4190; w = 458; h = 153 },
  @{ name = 'article-cardiology.jpg'; x = 570; y = 4190; w = 458; h = 153 },
  @{ name = 'article-blood-pressure.jpg'; x = 1044; y = 4190; w = 458; h = 153 },
  @{ name = 'doctor-dildora-azimova.jpg'; x = 96; y = 2912; w = 340; h = 277 },
  @{ name = 'doctor-alisher-muhitdinov.jpg'; x = 452; y = 2912; w = 340; h = 277 },
  @{ name = 'doctor-munisa-ikromova.jpg'; x = 808; y = 2912; w = 340; h = 277 }
)

try {
  foreach ($photo in $photos) {
    $rectangle = [System.Drawing.Rectangle]::new($photo.x * 2, $photo.y * 2, $photo.w * 2, $photo.h * 2)
    $crop = $bitmap.Clone($rectangle, $bitmap.PixelFormat)
    try { $crop.Save((Join-Path $target $photo.name), $jpeg, $parameters) }
    finally { $crop.Dispose() }
  }
}
finally {
  $bitmap.Dispose()
  $parameters.Dispose()
}
