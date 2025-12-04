# Modification de la méthode init_onglet_modifier pour ajouter les champs de date et heure
def init_onglet_modifier(self):
    # Frame pour la sélection du client
    frame_selection = ttk.LabelFrame(self.tab_modifier, text="Sélectionner un client", padding=10)
    frame_selection.pack(fill='x', padx=10, pady=5)

    self.liste_clients = ttk.Treeview(frame_selection, 
                                    columns=('Date', 'Heure', 'Nom', 'Commandes'),
                                    show='headings')
    self.liste_clients.heading('Date', text='Date')
    self.liste_clients.heading('Heure', text='Heure')
    self.liste_clients.heading('Nom', text='Nom')
    self.liste_clients.heading('Commandes', text='Commandes')
    self.liste_clients.pack(fill='both', expand=True, padx=5, pady=5)

    # Frame pour les modifications
    frame_modif = ttk.LabelFrame(self.tab_modifier, text="Modifier la commande", padding=10)
    frame_modif.pack(fill='x', padx=10, pady=5)

    # Champs de modification de date et heure
    ttk.Label(frame_modif, text="Jour (1-31):").grid(row=0, column=0, padx=5, pady=5)
    self.modif_jour_var = tk.StringVar()
    ttk.Entry(frame_modif, textvariable=self.modif_jour_var).grid(row=0, column=1, padx=5, pady=5)

    ttk.Label(frame_modif, text="Mois (1-12):").grid(row=1, column=0, padx=5, pady=5)
    self.modif_mois_var = tk.StringVar()
    ttk.Entry(frame_modif, textvariable=self.modif_mois_var).grid(row=1, column=1, padx=5, pady=5)

    ttk.Label(frame_modif, text="Heure (0-23):").grid(row=2, column=0, padx=5, pady=5)
    self.modif_heure_var = tk.StringVar()
    ttk.Entry(frame_modif, textvariable=self.modif_heure_var).grid(row=2, column=1, padx=5, pady=5)

    # Champs de modification des commandes
    ttk.Label(frame_modif, text="Objet:").grid(row=3, column=0, padx=5, pady=5)
    self.modif_objet_var = tk.StringVar()
    ttk.Entry(frame_modif, textvariable=self.modif_objet_var).grid(row=3, column=1, padx=5, pady=5)

    ttk.Label(frame_modif, text="Nouvelle quantité:").grid(row=4, column=0, padx=5, pady=5)
    self.modif_quantite_var = tk.StringVar()
    ttk.Entry(frame_modif, textvariable=self.modif_quantite_var).grid(row=4, column=1, padx=5, pady=5)

    # Boutons
    frame_boutons = ttk.Frame(self.tab_modifier)
    frame_boutons.pack(fill='x', padx=10, pady=5)

    ttk.Button(frame_boutons, text="Modifier Date/Heure", 
              command=self.modifier_date_heure).pack(side='left', padx=5)
    ttk.Button(frame_boutons, text="Modifier Commande", 
              command=self.modifier_commande).pack(side='left', padx=5)
    ttk.Button(frame_boutons, text="Supprimer Client", 
              command=self.supprimer_client).pack(side='left', padx=5)
    ttk.Button(frame_boutons, text="Actualiser", 
              command=self.actualiser_modification).pack(side='left', padx=5)

    # Binding pour remplir les champs lors de la sélection
    self.liste_clients.bind('<<TreeviewSelect>>', self.remplir_champs_modification)
    
    self.actualiser_modification()

def remplir_champs_modification(self, event=None):
    selection = self.liste_clients.selection()
    if selection:
        client_index = self.liste_clients.index(selection[0])
        client = self.gestionnaire.clients[client_index]
        
        # Remplir les champs de date et heure
        self.modif_jour_var.set(str(client.date_commande.day))
        self.modif_mois_var.set(str(client.date_commande.month))
        self.modif_heure_var.set(str(client.heure))

def modifier_date_heure(self):
    selection = self.liste_clients.selection()
    if not selection:
        messagebox.showerror("Erreur", "Veuillez sélectionner un client")
        return
        
    jour = self.modif_jour_var.get().strip()
    mois = self.modif_mois_var.get().strip()
    heure = self.modif_heure_var.get().strip()
    
    if not all([jour, mois, heure]):
        messagebox.showerror("Erreur", "Veuillez remplir tous les champs")
        return
        
    if not valider_date(jour, mois):
        messagebox.showerror("Erreur", "Date invalide")
        return
        
    if not valider_heure(heure):
        messagebox.showerror("Erreur", "L'heure doit être entre 0 et 23")
        return
        
    client_index = self.liste_clients.index(selection[0])
    if self.gestionnaire.modifier_date_heure(client_index, int(jour), int(mois), int(heure)):
        self.gestionnaire.sauvegarder_donnees('commandes.json')
        messagebox.showinfo("Succès", "Date et heure modifiées avec succès")
        self.actualiser_modification()
        self.actualiser_liste()
    else:
        messagebox.showerror("Erreur", "Impossible de modifier la date et l'heure")