#!/usr/bin/env python3
"""Check the studio site before pushing: python3 check-site.py

Browser games: homepage hero and grid, listed in games.json.
VR games: only on the VR games tab (vr/index.html), listed in vr-games.json.
Fails if a VR game reaches the homepage or games.json, if a page links a game
that isn't in its list, if a VR game isn't marked live, or if a picture is missing.
"""
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
read = lambda p: open(os.path.join(here, p), encoding='utf-8').read()
GAME = r'href="https://sebharmsworth\.github\.io/([a-z0-9-]+)/"'

def cards(html):
    """Slugs linked by the featured card and the grid cards, with their pictures."""
    out = []
    for block in re.findall(r'<a class="featured"[\s\S]*?</a>|<li class="game"[\s\S]*?</li>', html):
        slug = re.search(GAME, block)
        img = re.search(r'<img src="([^"]+)"', block)
        if slug: out.append((slug.group(1), img.group(1) if img else None))
    return out

errors = []
browser = json.loads(read('games.json'))['games']
vr = json.loads(read('vr-games.json'))['games'] if os.path.exists(os.path.join(here, 'vr-games.json')) else []
bslugs = {g['slug'] for g in browser}
vslugs = {g['slug'] for g in vr}

for g in browser:
    if g.get('platform') == 'vr' or g['slug'] in vslugs:
        errors.append(f"games.json lists {g['slug']}, a VR game. VR games go in vr-games.json only.")
for g in vr:
    if g.get('platform') != 'vr':
        errors.append(f"vr-games.json: {g['slug']} needs \"platform\": \"vr\".")

for slug, img in cards(read('index.html')):
    if slug in vslugs:
        errors.append(f"index.html shows {slug}, a VR game. The homepage hero and grid are for browser games only.")
    elif slug not in bslugs:
        errors.append(f"index.html shows {slug}, which isn't in games.json.")
    if img and not os.path.exists(os.path.join(here, img)):
        errors.append(f"index.html: missing picture {img}.")

if os.path.exists(os.path.join(here, 'vr/index.html')):
    live = {g['slug'] for g in vr if g.get('live')}
    shown = cards(read('vr/index.html'))
    for slug, img in shown:
        if slug not in vslugs:
            errors.append(f"vr/index.html shows {slug}, which isn't in vr-games.json. Browser games stay on the homepage.")
        elif slug not in live:
            errors.append(f"vr/index.html shows {slug}, which isn't live yet. Set \"live\": true in vr-games.json once its repo is live.")
        if img and not os.path.exists(os.path.join(here, 'vr', img)):
            errors.append(f"vr/index.html: missing picture {img}.")
    if 'href="vr/"' in read('index.html') and not any(s in live for s, _ in shown):
        errors.append("The homepage links the VR games tab, but the tab has no live VR game yet.")

if errors:
    print('check-site: FAILED'); [print(' -', e) for e in errors]; sys.exit(1)
print(f'check-site: OK ({len(browser)} browser games, {len(vr)} VR games)')
