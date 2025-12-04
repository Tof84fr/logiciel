import React from 'react'

export default function OrderList({ orders }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Liste des Commandes</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucune commande enregistrée</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Date</th>
                <th className="px-4 py-3 text-left font-semibold">Heure</th>
                <th className="px-4 py-3 text-left font-semibold">Nom</th>
                <th className="px-4 py-3 text-left font-semibold">Articles</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{order.date}</td>
                  <td className="px-4 py-3">{order.hour}h</td>
                  <td className="px-4 py-3 font-medium">{order.name}</td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      {Object.entries(order.items).map(([item, qty]) => (
                        <div key={item} className="text-sm">
                          {item}: <span className="font-semibold">{qty}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
