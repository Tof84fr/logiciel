from datetime import date

class Client:
    def __init__(self, nom, date_commande, heure, commandes):
        self.nom = nom
        self.date_commande = date_commande  # datetime.date object
        self.heure = heure
        self.commandes = commandes  # dictionnaire {objet: quantité}