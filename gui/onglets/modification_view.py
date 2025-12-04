import tkinter as tk
from tkinter import ttk, messagebox
from utils.validation import valider_date, valider_heure

class ModificationView(ttk.Frame):
    def __init__(self, parent, gestionnaire):
        super().__init__(parent)
        self.gestionnaire = gestionnaire
        self._init_ui()
    
    def _init_ui(self):
        # Créer l'interface de modification ici
        # (Code existant de l'interface de modification)