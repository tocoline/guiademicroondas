"""Monta src/data/produtos.json a partir do levantamento bruto do Mercado Livre e dos links de afiliado (mesma ordem)."""
import json, re
raw=[l.rstrip('\n').split('~') for f in ('raw-ml-2026-12-22.txt','raw-ml-lote3.txt','raw-ml-lote4.txt','raw-ml-lote5.txt') for l in open(f,encoding='utf8') if l.strip()]
links=[l.strip() for f in ('links1.txt','links2.txt','links3.txt','links4.txt','links5.txt') for l in open(f) if l.strip()]
assert len(raw)==len(links),(len(raw),len(links))
def num(s):
    m=re.search(r'[\d,\.]+',s or ''); return float(m.group().replace(',','.')) if m else None
def watts(s):
    if not s: return None
    v=num(s); return int(round(v*1000)) if 'kW' in s else int(v)
out=[]
for i,(r,link) in enumerate(zip(raw,links)):
    path,nota,aval,preco,cap,pot,marca,modelo,montagem,grill,espelhada,prato,efic,digital,img,tit=r
    t=tit.lower()
    if 'pipoqueira' in t: cat='pipoqueira'
    elif 'esteriliz' in t: cat='esterilizador'
    elif 'silicone' in t: cat='forma-silicone'
    elif 'pudim' in t: cat='forma-pudim'
    elif 'caçarola' in t: cat='cacarola'
    elif 'tampa' in t: cat='tampa'
    elif 'omelet' in t or 'ovos' in t: cat='omeleteira'
    elif 'pote' in t: cat='potes-vidro'
    elif t.startswith('capa'): cat='capa'
    elif 'embutir' in (montagem or '').lower(): cat='embutir'
    elif 'air fryer' in t or 'airfryer' in t or grill=='Sim': cat='combo'
    else:
        c=num(cap)
        cat='compacto' if c<=23 else ('medio' if c<=28 else 'grande')
    eh_mo = cat in ('compacto','medio','grande','embutir','combo')
    p={'id':f'm{i}','cat':cat,'titulo':tit,'marca':marca,'img':'https://http2.mlstatic.com/D_NQ_NP_'+img,
       'link':link if link.startswith('https') else '','url':'https://www.mercadolivre.com.br'+path,
       'nota':float(nota) if nota else None,'avaliacoes':int(aval) if aval else None,
       'preco':float(preco) if preco else None,'conferido':'2026-12-22'}
    if eh_mo:
        p.update({'modelo':modelo,'capacidade':num(cap),'potencia':watts(pot),
                  'tipo':'embutir' if cat=='embutir' else ('combo' if cat=='combo' else 'bancada'),
                  'grill':grill=='Sim','airfryer':('air fryer' in t or 'airfryer' in t),
                  'espelhado':espelhada=='Sim','prato':num(prato),'eficiencia':(efic if efic in ('A','B','C') else None)})
    out.append(p)
json.dump(out,open('../src/data/produtos.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
from collections import Counter; print(Counter(p['cat'] for p in out))
