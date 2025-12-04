import os
import zipfile

def create_download_package():
    # Nom du fichier ZIP
    zip_filename = 'gestionnaire_commandes.zip'
    
    # Liste des fichiers à inclure
    files_to_include = [
        ('main.py', 'main.py'),
        ('models/client.py', 'models/client.py'),
        ('utils/gestionnaire_commandes.py', 'utils/gestionnaire_commandes.py'),
        ('utils/validation.py', 'utils/validation.py'),
        ('gui/interface.py', 'gui/interface.py'),
        ('README.md', 'README.md'),
        ('lancer_programme.bat', 'lancer_programme.bat'),
        ('lancer_programme.sh', 'lancer_programme.sh'),
    ]
    
    # Créer les dossiers nécessaires dans le ZIP
    with zipfile.ZipFile(zip_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        # Ajouter les fichiers au ZIP
        for file_path, zip_path in files_to_include:
            if os.path.exists(file_path):
                # Créer les dossiers nécessaires dans le ZIP
                if '/' in zip_path:
                    dir_path = os.path.dirname(zip_path)
                    try:
                        zipf.getinfo(f'{dir_path}/')
                    except KeyError:
                        zipf.writestr(f'{dir_path}/', '')
                
                # Ajouter le fichier
                zipf.write(file_path, zip_path)
    
    print(f"\nProgramme empaqueté avec succès dans '{zip_filename}'")
    print("Le fichier ZIP contient :")
    print("- README.md avec les instructions")
    print("- Tous les fichiers du programme")
    print("- Raccourcis de lancement (.bat et .sh)")

if __name__ == "__main__":
    create_download_package()