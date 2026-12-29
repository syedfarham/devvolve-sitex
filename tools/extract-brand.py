from pathlib import Path
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
target = root / 'design' / 'assets'
target.mkdir(parents=True, exist_ok=True)
reader = PdfReader(r'C:\Users\`COMFINITE\Downloads\DevVolve Brand Guidelines.pdf')
image = reader.pages[15].images[0].image.convert('RGB')
image = image.crop((100, 80, 1420, 1460))
image.thumbnail((850, 900))
image.save(target / 'glass-mark.webp', 'WEBP', quality=88)
