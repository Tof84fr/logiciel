import tkinter as tk
from tkinter import ttk

class TotauxView:
    def __init__(self, parent, gestionnaire):
        self.parent = parent
        self.gestionnaire = gestionnaire
        
        # Création des onglets
        self.notebook = ttk.Notebook(self.parent)
        self.notebook.pack(expand=True, fill='both', padx=10, pady=5)
        
        # Onglets pour les différents types de totaux
        self.tab_objets = ttk.Frame(self.notebook)
        self.tab_jours = ttk.Frame(self.notebook)
        self.tab_general = ttk.Frame(self.notebook)
        
        self.notebook.add(self.tab_objets, text='Par Objet')
        self.notebook.add(self.tab_jours, text='Par Jour')
        self.notebook.add(self.tab_general, text='Total Général')
        
        self._init_totaux_objets()
        self._init_totaux_jours()
        self._init_total_general()
    
    def _init_totaux_objets(self):
        self.tree_objets = ttk.Treeview(self.tab_objets, 
                                      columns=('Objet', 'Total'),
                                      show='headings')
        self.tree_objets.heading('Objet', text='Objet')
        self.tree_objets.heading('Total', text='Total')
        self.tree_objets.pack(fill='both', expand=True, padx=5, pady=5)
    
    def _init_totaux_jours(self):
        self.tree_jours = ttk.Treeview(self.tab_jours,
                                     columns=('Date', 'Objet', 'Total'),
                                     show='headings')
        self.tree_jours.heading('Date', text='Date')
        self.tree_jours.heading('Objet', text='Objet')
        self.tree_jours.heading('Total', text='Total')
        self.tree_jours.pack(fill='both', expand=True, padx=5, pady=5)
    
    def _init_total_general(self):
        style = ttk.Style()
        style.configure("Grand.TLabel", font=('Helvetica', 16, 'bold'))
        
        frame = ttk.Frame(self.tab_general, padding="20")
        frame.pack(expand=True, fill='both')
        
        self.label_total = ttk.Label(frame, 
                                   text="Total général: 0",
                                   style="Grand.TLabel")
        self.label_total.pack(expand=True)
    
    def actualiser(self):
        from utils.calcul_totaux import (
            calculer_totaux_par_objet,
            calculer_totaux_par_jour,
            calculer_total_general
        )
        
        # Actualiser totaux par objet
        for item in self.tree_objets.get_children():
            self.tree_objets.delete(item)
        
        totaux_objets = calculer_totaux_par_objet(self.gestionnaire.clients)
        for objet, total in sorted(totaux_objets.items()):
            self.tree_objets.insert('', 'end', values=(objet, total))
        
        # Actualiser totaux par jour
        for item in self.tree_jours.get_children():
            self.tree_jours.delete(item)
        
        totaux_jours = calculer_totaux_par_jour(self.gestionnaire.clients)
        for date, objets in sorted(totaux_jours.items()):
            for objet, total in sorted(objets.items()):
                self.tree_jours.insert('', 'end', values=(date, objet, total))
        
        # Actualiser total général
        total_general = calculer_total_general(self.gestionnaire.clients)
        self.label_total.config(text=f"Total général: {total_general} objets")