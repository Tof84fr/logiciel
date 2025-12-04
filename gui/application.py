import tkinter as tk
from tkinter import ttk
from gui.onglets.ajout_view import AjoutView
from gui.onglets.liste_view import ListeView
from gui.onglets.totaux_view import TotauxView
from gui.onglets.modification_view import ModificationView
from utils.gestionnaire_commandes import GestionnaireCommandes

class Application:
    def __init__(self, master):
        self.master = master
        self.master.title("Gestionnaire de Commandes")
        self.master.geometry("900x700")
        
        # Initialisation du gestionnaire
        self.gestionnaire = GestionnaireCommandes()
        self.gestionnaire.charger_donnees('commandes.json')
        
        # Création du notebook principal
        self.notebook = ttk.Notebook(self.master)
        self.notebook.pack(expand=True, fill='both', padx=20, pady=20)
        
        # Création des onglets
        self.ajout_view = AjoutView(self.notebook, self.gestionnaire)
        self.liste_view = ListeView(self.notebook, self.gestionnaire)
        self.modification_view = ModificationView(self.notebook, self.gestionnaire)
        self.totaux_view = TotauxView(self.notebook, self.gestionnaire)
        
        # Ajout des onglets
        self.notebook.add(self.ajout_view, text='Ajouter Client')
        self.notebook.add(self.liste_view, text='Liste Clients')
        self.notebook.add(self.modification_view, text='Modifier/Supprimer')
        self.notebook.add(self.totaux_view, text='Totaux')