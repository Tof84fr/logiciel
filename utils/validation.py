from datetime import date

def valider_heure(heure):
    try:
        heure = int(heure)
        return 0 <= heure <= 23
    except ValueError:
        return False

def valider_quantite(quantite):
    try:
        quantite = int(quantite)
        return quantite > 0
    except ValueError:
        return False

def valider_date(jour, mois):
    try:
        jour = int(jour)
        mois = int(mois)
        if not (1 <= mois <= 12 and 1 <= jour <= 31):
            return False
        # Vérifie si la date est valide
        date(date.today().year, mois, jour)
        return True
    except ValueError:
        return False