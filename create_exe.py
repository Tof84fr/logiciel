import os
import subprocess
import shutil
import platform

def create_executable():
    # Installation de PyInstaller si nécessaire
    subprocess.run(['pip', 'install', 'pyinstaller'])
    
    # Déterminer le système d'exploitation
    system = platform.system().lower()
    
    # Configuration de PyInstaller
    cmd = [
        'pyinstaller',
        '--noconfirm',
        '--onefile',
        '--windowed',
        '--name', 'GestionnaireCommandes',
        '--add-data', f'models{os.pathsep}models',
        '--add-data', f'utils{os.pathsep}utils',
        '--add-data', f'gui{os.pathsep}gui',
        'main.py'
    ]
    
    # Création de l'exécutable
    subprocess.run(cmd)
    
    # Créer le dossier de distribution final
    dist_folder = 'Distribution'
    if os.path.exists(dist_folder):
        shutil.rmtree(dist_folder)
    os.makedirs(dist_folder)
    
    # Copier l'exécutable
    exe_name = 'GestionnaireCommandes.exe' if system == 'windows' else 'GestionnaireCommandes'
    shutil.copy2(os.path.join('dist', exe_name), dist_folder)
    
    # Créer le README
    readme_content = """Gestionnaire de Commandes
======================

Instructions d'utilisation :
1. Double-cliquez simplement sur l'exécutable 'GestionnaireCommandes' pour lancer le programme
2. Aucune installation de Python n'est nécessaire

Le programme sauvegardera automatiquement vos données dans 'commandes.json'
"""
    with open(os.path.join(dist_folder, 'README.txt'), 'w', encoding='utf-8') as f:
        f.write(readme_content)
    
    # Nettoyer les fichiers temporaires
    if os.path.exists('build'):
        shutil.rmtree('build')
    if os.path.exists('dist'):
        shutil.rmtree('dist')
    if os.path.exists('GestionnaireCommandes.spec'):
        os.remove('GestionnaireCommandes.spec')
    
    print("\nExécutable créé avec succès!")
    print(f"Vous trouverez l'exécutable dans le dossier '{dist_folder}'")
    print("Il contient:")
    print("- L'exécutable du programme")
    print("- Le fichier README.txt avec les instructions")

if __name__ == "__main__":
    create_executable()