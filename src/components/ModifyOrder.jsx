import React, { useState } from 'react'

export default function ModifyOrder({ orders, onSave }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [newHour, setNewHour] = useState('')

  const selectedOrder = selectedIndex !== null ? orders[selectedIndex] : null

  const modifyHour = () => {
    if (selectedIndex === null) {
      alert('Veuillez sélectionner une commande')
      return
    }

    const h = parseInt(newHour)
    if (isNaN(h) || h < 0 || h > 23) {
      alert('L\'heure doit être entre 0 et 23')
      return
    }

    const newOrders = [...orders]
    newOrders[selectedIndex] = { ...newOrders[selectedIndex], hour: h }

    newOrders.sort((a, b) => {
      const dateA = new Date(a.date.split('/').reverse().join('-'))
      const dateB = new Date(b.date.split('/').reverse().join('-'))
      if (dateA.getTime() !== dateB.getTime()) return dateA - dateB
      if (a.hour !== b.hour) return a.hour - b.hour
      return a.name.localeCompare(b.name)
    })

    onSave(newOrders)
    setSelectedIndex(null)
    setNewHour('')
    alert('Heure modifiée avec succès')
  }

  const deleteOrder = () => {
    if (selectedIndex === null) {
      alert('Veuillez sélectionner une commande')
      return
    }

    if (confirm('Voulez-vous vraiment supprimer cette commande ?')) {
      const newOrders = orders.filter((_, i) => i !== selectedIndex)
      onSave(newOrders)
      setSelectedIndex(null)
      alert('Commande supprimée avec succès')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Modifier ou Supprimer une Commande</h2>

      <div className="mb-6">
        <h3 className="font-medium mb-3">Sélectionner une commande</h3>
        {orders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Aucune commande enregistrée</p>
        ) : (
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">Date</th>
                  <th className="px-4 py-2 text-left">Heure</th>
                  <th className="px-4 py-2 text-left">Nom</th>
                  <th className="px-4 py-2 text-left">Articles</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr
                    key={index}
                    className={`border-t cursor-pointer ${
                      selectedIndex === index ? 'bg-blue-50' : 'hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      setSelectedIndex(index)
                      setNewHour(order.hour.toString())
                    }}
                  >
                    <td className="px-4 py-2">{order.date}</td>
                    <td className="px-4 py-2">{order.hour}h</td>
                    <td className="px-4 py-2 font-medium">{order.name}</td>
                    <td className="px-4 py-2">
                      {Object.entries(order.items)
                        .map(([item, qty]) => `${item}: ${qty}`)
                        .join(', ')}
                    </td>
                    <td className="px-4 py-2">
                      {selectedIndex === index && (
                        <span className="text-blue-600 font-medium">Sélectionné</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && (
        <div className="border-t pt-6">
          <h3 className="font-medium mb-4">Modifier la commande sélectionnée</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Nouvelle heure (0-23)
              </label>
              <input
                type="number"
                min="0"
                max="23"
                value={newHour}
                onChange={(e) => setNewHour(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={modifyHour}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Modifier l'heure
            </button>
            <button
              onClick={deleteOrder}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Supprimer la commande
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
