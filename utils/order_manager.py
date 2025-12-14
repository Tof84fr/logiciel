import json
import os
from datetime import datetime
from pathlib import Path

class OrderManager:
    def __init__(self):
        self.orders = []
        self.data_file = self._get_data_file()
        self.load_orders()

    def _get_data_file(self):
        if os.name == 'nt':
            app_data = os.getenv('APPDATA')
            app_dir = os.path.join(app_data, 'GestionnaireCommandes')
        else:
            app_dir = os.path.expanduser('~/.gestionnaire_commandes')

        os.makedirs(app_dir, exist_ok=True)
        return os.path.join(app_dir, 'orders.json')

    def load_orders(self):
        try:
            with open(self.data_file, 'r') as f:
                self.orders = json.load(f)
        except FileNotFoundError:
            self.orders = []

    def save_orders(self):
        with open(self.data_file, 'w') as f:
            json.dump(self.orders, f, indent=2)
    
    def add_order(self, name, hour, items):
        order = {
            'date': datetime.now().strftime("%d/%m/%Y"),
            'hour': hour,
            'name': name.upper(),
            'items': items
        }
        self.orders.append(order)
        self._sort_orders()
        self.save_orders()
    
    def modify_hour(self, index, new_hour):
        if 0 <= index < len(self.orders):
            self.orders[index]['hour'] = new_hour
            self._sort_orders()
            self.save_orders()
    
    def delete_order(self, index):
        if 0 <= index < len(self.orders):
            del self.orders[index]
            self.save_orders()
    
    def get_orders(self):
        return self.orders
    
    def _sort_orders(self):
        self.orders.sort(key=lambda x: (
            datetime.strptime(x['date'], "%d/%m/%Y"),
            x['hour'],
            x['name']
        ))