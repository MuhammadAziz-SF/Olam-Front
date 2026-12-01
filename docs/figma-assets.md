# Figma images

The supplied `OLAM KLINIKA (4).zip` through `(6).zip` contain the three original quick service PNG exports. They are copied to `public/figma/quick-*.png`.

The supplied `OLAM KLINIKA.zip` contains a rendered `Homepage.png`, not separate photo files. `scripts/extract-figma-photos.ps1` crops that 2x Figma export into the JPG files in `public/figma/`. These are display quality crops. Replace them with original Figma image exports when available.

| Asset | Placement |
| --- | --- |
| `hero-doctor.jpg` | Homepage hero |
| `mri-scanner.jpg` | Diagnostics section |
| `article-*.jpg` | Matching homepage article cards |
| `doctor-*.jpg` | Doctor cards and details, only when the API name matches the person shown |

The current backend seed contains Иван Петров, Анна Иванова, and Алексей Смирнов. The Figma portraits are of Дильдора Азимова, Алишер Мухитдинов, and Муниса Икромова. The frontend does not assign those portraits to the seed doctors.
