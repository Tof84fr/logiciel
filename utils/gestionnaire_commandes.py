def modifier_date_heure(self, client_index, jour, mois, heure):
    if 0 <= client_index < len(self.clients):
        client = self.clients[client_index]
        client.date_commande = date(date.today().year, mois, jour)
        client.heure = heure
        self._trier_clients()
        return True
    return False