#!/usr/bin/env python3
"""Build a self-contained MedCORE macOS application from the current site."""
import pathlib, shutil, subprocess, plistlib
root = pathlib.Path(__file__).resolve().parent.parent
app = root / 'desktop/build/MedCORE.app'
if app.exists(): shutil.rmtree(app)
mac = app/'Contents/MacOS'; site = app/'Contents/Resources/Site'
mac.mkdir(parents=True); site.mkdir(parents=True)
for name in ['index.html','404.html','about','account','assets','faq','library','login','resources','signup','stats','auth-nav.js','medcore-sync.js']:
    src=root/name; dst=site/name
    if src.is_dir(): shutil.copytree(src,dst)
    else: shutil.copy2(src,dst)
(site/'bank').mkdir(); shutil.copy2(root/'bank/complete.jsonl',site/'bank/complete.jsonl')
# Keep the shipped website untouched; offline account controls explain the mode switch.
help_page='''<!doctype html><meta charset="utf-8"><title>MedCORE Offline</title><style>body{background:#101417;color:#e9eee9;font:18px system-ui;max-width:640px;margin:100px auto;padding:24px}a{color:#b7e878}</style><h1>Your offline study library</h1><p>All bundled study resources are available without signing in. Your practice progress is saved on this Mac.</p><p>Choose <b>Online Site</b> in the app toolbar to sign in and use account progress syncing. Offline and online progress are separate.</p><a href="/library/">Open library</a> · <a href="/stats/">View offline statistics</a>'''
for name in ['login','signup','account']:
    (site/name/'index.html').write_text(help_page)
(site/'medcore-sync.js').write_text('/* Offline mode: practice apps save directly to localStorage. */\n')
# Generate the standard macOS icon representations from the supplied artwork.
iconset = root / 'desktop/build/MedCORE.iconset'
iconset.mkdir(exist_ok=True)
for size in [16, 32, 128, 256, 512]:
    for scale in [1, 2]:
        pixels = size * scale
        filename = f'icon_{size}x{size}' + ('@2x' if scale == 2 else '') + '.png'
        subprocess.run(['sips', '-z', str(pixels), str(pixels), str(root/'desktop/MedCORE/MedCORE.png'), '--out', str(iconset/filename)], check=True, stdout=subprocess.DEVNULL)
subprocess.run(['iconutil', '-c', 'icns', str(iconset), '-o', str(app/'Contents/Resources/MedCORE.icns')], check=True)
info={'CFBundleName':'MedCORE','CFBundleDisplayName':'MedCORE','CFBundleIdentifier':'com.ahmdzafr.medcore','CFBundleExecutable':'MedCORE','CFBundlePackageType':'APPL','CFBundleShortVersionString':'1.0','CFBundleVersion':'2','CFBundleIconFile':'MedCORE.icns','LSMinimumSystemVersion':'13.0','NSHighResolutionCapable':True,'NSAppTransportSecurity':{'NSAllowsLocalNetworking':True}}
with (app/'Contents/Info.plist').open('wb') as f: plistlib.dump(info,f)
subprocess.run(['swiftc','-O','-module-cache-path','/tmp/medcore-swift-cache','-framework','Cocoa','-framework','WebKit','-framework','Network',str(root/'desktop/MedCORE/main.swift'),'-o',str(mac/'MedCORE')],check=True)
subprocess.run(['codesign','--force','--deep','--sign','-',str(app)],check=True)
print(app)
