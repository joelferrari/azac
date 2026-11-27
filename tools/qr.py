"""Génère les QR-codes de paiement suisses (QR-facture) du site, en SVG.

- public/img/qr-don.svg          : don libre (sans montant)
- public/img/qr-amis-<id>.svg    : cotisation des Amis d'AZAC (montant + message), d'après data/amis.js

Usage (depuis la racine du site) :  pip install segno  puis  python3 tools/qr.py
Le contenu de base (IBAN, bénéficiaire, adresse) est dans tools/qr-base.txt.
Norme SIX : correction d'erreur M, croix suisse au centre.
"""
import json
import os
import subprocess

import segno

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = open(os.path.join(ROOT, 'tools/qr-base.txt'), encoding='utf-8').read().rstrip('\n').split('\n')
assert BASE[0] == 'SPC' and len(BASE) == 31, 'qr-base.txt : format inattendu'
AMOUNT, MESSAGE = 18, 29  # lignes (index 0) du montant et de la communication


def svg(payload):
    qr = segno.make(payload, error='m', micro=False, boost_error=False)
    size = qr.symbol_size(border=0)[0]
    dark = ''.join(f'M{x} {y}h1v1h-1z' for y, row in enumerate(qr.matrix) for x, d in enumerate(row) if d)
    c, box = size / 2, size * 7 / 46
    outer, arm_w, arm_l = box + size * 0.024, box * 0.2, box * 0.6
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" shape-rendering="crispEdges">
<rect width="{size}" height="{size}" fill="#fff"/>
<path fill="#000" d="{dark}"/>
<g shape-rendering="geometricPrecision">
<rect x="{c - outer / 2}" y="{c - outer / 2}" width="{outer}" height="{outer}" fill="#fff"/>
<rect x="{c - box / 2}" y="{c - box / 2}" width="{box}" height="{box}" fill="#000"/>
<rect x="{c - arm_w / 2}" y="{c - arm_l / 2}" width="{arm_w}" height="{arm_l}" fill="#fff"/>
<rect x="{c - arm_l / 2}" y="{c - arm_w / 2}" width="{arm_l}" height="{arm_w}" fill="#fff"/>
</g>
</svg>
'''


def write(name, amount='', message=''):
    lines = list(BASE)
    lines[AMOUNT] = amount
    lines[MESSAGE] = message
    path = os.path.join(ROOT, 'public/img', name)
    open(path, 'w').write(svg('\n'.join(lines)))
    print(name, amount or '(montant libre)', message)


write('qr-don.svg')
amis = json.loads(subprocess.check_output(['node', '-p', "JSON.stringify(require('./data/amis'))"], cwd=ROOT))
for cat in amis:
    write(f"qr-amis-{cat['id']}.svg", f"{cat['amount']:.2f}", cat['qr'])
