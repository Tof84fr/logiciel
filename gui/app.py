import tkinter as tk
from tkinter import ttk
from .views.order_view import OrderView
from .views.list_view import ListView
from .views.stats_view import StatsView
from utils.order_manager import OrderManager

class App:
    def __init__(self, master):
        self.master = master
        self.order_manager = OrderManager()
        
        # Create notebook for tabs
        self.notebook = ttk.Notebook(master)
        self.notebook.pack(expand=True, fill='both', padx=10, pady=5)
        
        # Create views
        self.order_view = OrderView(self.notebook, self.order_manager)
        self.list_view = ListView(self.notebook, self.order_manager)
        self.stats_view = StatsView(self.notebook, self.order_manager)
        
        # Add tabs
        self.notebook.add(self.order_view, text='Nouvelle Commande')
        self.notebook.add(self.list_view, text='Liste & Modification')
        self.notebook.add(self.stats_view, text='Statistiques')
        
        # Bind tab change event to refresh list view
        self.notebook.bind("<<NotebookTabChanged>>", self._on_tab_change)

    def _on_tab_change(self, event):
        selected_tab = self.notebook.tab(self.notebook.select(), "text")
        if selected_tab == 'Liste & Modification':
            self.list_view.refresh_list()
        elif selected_tab == 'Statistiques':
            self.stats_view.refresh_stats() # Assumer qu'une méthode de rafraîchissement des stats est nécessaire