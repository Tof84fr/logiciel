import React, { useState, useEffect } from 'react'

export default function ModifyOrder({ orders, onSave }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [newName, setNewName] = useState('')
  const [newDate, setNewDate] = useState('')
  const [newHour, setNewHour] = useState('')
  const [newObservations, setNewObservations] = useState('')
  const [newItems, setNewItems] = useState([])
  const [currentItem, setCurrentItem] = useState('')
  const [currentQuantity, setCurrentQuantity] = useState('')

  const selectedOrder = selectedIndex !== null ? orders[selectedIndex] : null

  useEffect(() => {
    if (selectedOrder) {
      setNewName(selectedOrder.name || '')
      setNewDate(selectedOrder.date || '')
      setNewHour(selectedOrder.hour?.toString() || '')
      setNewObservations(selectedOrder.observations || '')
      const itemsArray = Object.entries(selectedOrder.items).map(([item, qty]) => ({
        item,
        quantity: qty
      }))
      setNewItems(itemsArray)
    }
  }, [selectedOrder])

  const addItem = () => {
    if (!currentItem || !currentQuantity) {
      alert('Veuillez remplir tous les champs')
      return
    }

    const qty = parseInt(currentQuantity)
    if (isNaN(qty) || qty <= 0) {
      alert('La quantité doit être un nombre positif')
      return
    }

    setNewItems([...newItems, { item: currentItem, quantity: qty }])
    setCurrentItem('')
    setCurrentQuantity('')
  }

  const removeItem = (index) => {
    setNewItems(newItems.filter((_, i) => i !== index))
  }

  const saveModifications = () => {
    if (!newName.trim()) {
      alert('Veuillez entrer un nom')
      return
    }

    if (!newDate.trim()) {
      alert('Veuillez entrer une date')
      return
    }

    const h = parseInt(newHour)
    if (isNaN(h) || h < 0 || h > 23) {
      alert('L\'heure doit être entre 0 et 23')
      return
    }

    if (newItems.length === 0) {
      alert('Veuillez ajouter au moins un article')
      return
    }

    const itemsObj = {}
    newItems.forEach(({ item, quantity }) => {
      itemsObj[item] = quantity
    })

    const updatedOrder = {
      date: newDate,
      hour: h,
      name: newName.toUpperCase(),
      items: itemsObj,
      observations: newObservations.trim() || undefined
    }

    const newOrders = [...orders]
    newOrders[selectedIndex] = updatedOrder

    newOrders.sort((a, b) => {
      const dateA = new Date(a.date.split('/').reverse().join('-'))
      const dateB = new Date(b.date.split('/').reverse().join('-'))
      if (dateA.getTime() !== dateB.getTime()) return dateA - dateB
      if (a.hour !== b.hour) return a.hour - b.hour
      return a.name.localeCompare(b.name)
    })

    onSave(newOrders)
    setSelectedIndex(null)
    alert('Commande modifiée avec succès')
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

          <div className="mb-6">
            <h4 className="font-medium mb-3">Informations client</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nom</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="text"
                  placeholder="JJ/MM/AAAA"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Heure (0-23)</label>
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
          </div>

          <div className="mb-6">
            <h4 className="font-medium mb-3">Observations (optionnel)</h4>
            <textarea
              value={newObservations}
              onChange={(e) => setNewObservations(e.target.value)}
              placeholder="Ajouter des observations ou commentaires..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="3"
            />
          </div>

          <div className="mb-6">
            <h4 className="font-medium mb-3">Articles</h4>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Article</label>
                <input
                  type="text"
                  value={currentItem}
                  onChange={(e) => setCurrentItem(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Quantité</label>
                <input
                  type="number"
                  min="1"
                  value={currentQuantity}
                  onChange={(e) => setCurrentQuantity(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={addItem}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Ajouter
                </button>
              </div>
            </div>

            {newItems.length > 0 && (
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left">Article</th>
                      <th className="px-4 py-2 text-left">Quantité</th>
                      <th className="px-4 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {newItems.map((item, index) => (
                      <tr key={index} className="border-t">
                        <td className="px-4 py-2">{item.item}</td>
                        <td className="px-4 py-2">{item.quantity}</td>
                        <td className="px-4 py-2">
                          <button
                            onClick={() => removeItem(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            Supprimer
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={saveModifications}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Enregistrer les modifications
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
