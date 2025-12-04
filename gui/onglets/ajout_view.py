import tkinter as tk
from tkinter import ttk, messagebox
from utils.validation import valider_date, valider_heure, valider_quantite

class AjoutView(ttk.Frame):
    def __init__(self, parent, gestionnaire):
        super().__init__(parent)
        self.gestionnaire = gestionnaire
        self._init_ui()
    
    def _init_ui(self):
        # Frame principal
        main_frame = ttk.Frame(self, padding="10")
        main_frame.pack(fill='both', expand=True)
        
        # Informations client
        client_frame = ttk.LabelFrame(main_frame, text="Informations client", padding="10")
        client_frame.pack(fill='x', pady=5)
        
        # Nom
        ttk.Label(client_frame, text="Nom:").grid(row=0, column=0, padx=5, pady=5)
        self.nom_var = tk.StringVar()
        ttk.Entry(client_frame, textvariable=self.nom_var).grid(row=0, column=1, padx=5, pady=5)
        
        # Date
        ttk.Label(client_frame, text="Jour (1-31):").grid(row=1, column=0, padx=5, pady=5)
        self.jour_var = tk.StringVar()
        ttk.Entry(client_frame, textvariable=self.jour_var).grid(row=1, column=1, padx=5, pady=5)
        
        ttk.Label(client_frame, text="Mois (1-12):").grid(row=2, column=0, padx=5, pady=5)
        self.mois_var = tk.StringVar()
        ttk.Entry(client_frame, textvariable=self.mois_var).grid(row=2, column=1, padx=5, pady=5)
        
        # Heure
        ttk.Label(client_frame, text="Heure (0-23):").grid(row=3, column=0, padx=5, pady=5)
        self.heure_var = tk.StringVar()
        ttk.Entry(client_frame, textvariable=self.heure_var).grid(row=3, column=1, padx=5, pady=5)
        
        # Commandes
        commandes_frame = ttk.LabelFrame(main_frame, text="Commandes", padding="10")
        commandes_frame.pack(fill='both', expand=True, pady=5)
        
        # Liste des commandes
        self.commandes_tree = ttk.Treeview(commandes_frame, columns=('Objet', 'Quantité'), show='headings')
        self.commandes_tree.heading('Objet', text='Objet')
        self.commandes_tree.heading('Quantité', text='Quantité')
        self.commandes_tree.pack(fill='both', expand=True, pady=5)
        
        # Ajout commande
        frame_ajout = ttk.Frame(commandes_frame)
        frame_ajout.pack(fill='x', pady=5)
        
        ttk.Label(frame_ajout, text="Objet:").pack(side='left', padx=5)
        self.objet_var = tk.StringVar()
        ttk.Entry(frame_ajout, textvariable=self.objet_var).pack(side='left', padx=5)
        
        ttk.Label(frame_ajout, text="Quantité:").pack(side='left', padx=5)
        self.quantite_var = tk.StringVar()
        ttk.Entry(frame_ajout, textvariable=self.quantite_var).pack(side='left', padx=5)
        
        ttk.Button(frame_ajout, text="Ajouter objet", 
                  command=self._ajouter_objet).pack(side='left', padx=5)
        
        # Boutons
        boutons_frame = ttk.Frame(main_frame)
        boutons_frame.pack(fill='x', pady=10)
        
        ttk.Button(boutons_frame, text="Enregistrer client", 
                  command=self._enregistrer_client).pack(side='left', padx=5)
        ttk.Button(boutons_frame, text="Effacer formulaire", 
                  command=self._effacer_formulaire).pack(side='left', padx=5)