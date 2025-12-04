from collections import defaultdict
from datetime import date

def calculer_totaux_par_objet(clients):
    """Calcule les totaux par objet pour tous les clients."""
    totaux = defaultdict(int)
    for client in clients:
        for objet, quantite in client.commandes.items():
            totaux[objet] += quantite
    return dict(totaux)

def calculer_totaux_par_jour(clients):
    """Calcule les totaux par jour et par objet."""
    totaux_jour = defaultdict(lambda: defaultdict(int))
    for client in clients:
        date_str = f"{client.date_commande.day:02d}/{client.date_commande.month:02d}"
        for objet, quantite in client.commandes.items():
            totaux_jour[date_str][objet] += quantite
    return dict(totaux_jour)

def calculer_total_general(clients):
    """Calcule le nombre total d'objets commandés."""
    total = 0
    for client in clients:
        for quantite in client.commandes.values():
            total += quantite
    return total