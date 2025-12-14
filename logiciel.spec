# -*- mode: python ; coding: utf-8 -*-
import os
import pkgutil

block_cipher = None

# Fonction pour trouver le chemin du package ttkthemes de manière portable
def get_ttkthemes_path():
    try:
        # Tente de trouver le chemin du module ttkthemes
        spec = pkgutil.find_loader('ttkthemes')
        if spec and spec.path:
            # Le chemin des thèmes est généralement dans le sous-dossier 'themes'
            return os.path.join(os.path.dirname(spec.path), 'themes')
    except Exception:
        pass
    return None

ttkthemes_path = get_ttkthemes_path()
ttkthemes_data = []
if ttkthemes_path:
    # Ajoute le dossier 'themes' de ttkthemes
    ttkthemes_data.append((ttkthemes_path, 'ttkthemes/themes'))

a = Analysis(
    ['main.py'],
    pathex=['.'],
    binaries=[],
    datas=[
        ('gui', 'gui'),
        ('utils', 'utils'),
        ('models', 'models'),
    ] + ttkthemes_data, # Ajout dynamique des données de ttkthemes
    hiddenimports=['ttkthemes'],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    win_no_prefer_redirects=False,
    win_private_assemblies=False,
    cipher=block_cipher,
    noarchive=False,
)
pyz = PYZ(a.pure, a.zipped_data, cipher=block_cipher)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.zipfiles,
    a.datas,
    [],
    name='GestionnaireCommandes',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
