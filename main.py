import tkinter as tk
from tkinter import ttk
from gui.app import App
from ttkthemes import ThemedTk

def main():
    # Utiliser ThemedTk au lieu de tk.Tk pour appliquer un thème moderne
    root = ThemedTk(theme="arc") # Le thème "arc" est moderne et agréable
    root.title("Gestionnaire de Commandes")
    root.geometry("800x600")
    app = App(root)
    root.mainloop()

if __name__ == "__main__":
    main()