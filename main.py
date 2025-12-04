import tkinter as tk
from tkinter import ttk
from gui.app import App

def main():
    root = tk.Tk()
    root.title("Gestionnaire de Commandes")
    root.geometry("800x600")
    app = App(root)
    root.mainloop()

if __name__ == "__main__":
    main()