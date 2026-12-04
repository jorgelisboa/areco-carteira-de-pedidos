"""Confere a página realmente baixada e prepara o enquadramento da tabela."""
from pathlib import Path
import json, re
import pypdfium2 as pdfium
from pypdf import PdfReader

base = Path(__file__).resolve().parents[1]
pdf = base / '.work' / 'relatorio.pdf'
expected = json.loads((base / '.work' / 'evidencia.json').read_text())
reader = PdfReader(pdf)
assert len(reader.pages) == 1
words = lambda s: ' '.join(s.split())
text = words(reader.pages[0].extract_text())
assert words(expected['total']) in text, text
assert words(expected['resumo']) in text
assert '4 pedido(s)' in text
assert re.findall(r'P-\d+', text) == expected['numeros']
for row in expected['pedidos']:
    assert words(row) in text, row
doc = pdfium.PdfDocument(pdf)
img = doc[0].render(scale=2.7).to_pil().convert('RGB')
img.crop((0,0,img.width,round(img.height * .49))).save(base/'public'/'telas'/'pdf.png')
print('PDF baixado conferido: linhas, datas, situação, contagem e total.')
