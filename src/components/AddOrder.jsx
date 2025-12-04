import React, { useState } from 'react'

export default function AddOrder({ orders, onSave }) {
  const [name, setName] = useState('')
  const [hour, setHour] = useState(new Date().getHours())
  const [items, setItems] = useState([])
  const [currentItem, setCurrentItem] = useState('')
  const [currentQuantity, setCurrentQuantity] = useState('')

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

    setItems([...items, { item: currentItem, quantity: qty }])
    setCurrentItem('')
    setCurrentQuantity('')
  }

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  const saveOrder = () => {
    if (!name.trim()) {
      alert('Veuillez entrer un nom')
      return
    }

    const h = parseInt(hour)
    if (isNaN(h) || h < 0 || h > 23) {
      alert('L\'heure doit être entre 0 et 23')
      return
    }

    if (items.length === 0) {
      alert('Veuillez ajouter au moins un article')
      return
    }

    const itemsObj = {}
    items.forEach(({ item, quantity }) => {
      itemsObj[item] = quantity
    })

    const newOrder = {
      date: new Date().toLocaleDateString('fr-FR'),
      hour: h,
      name: name.toUpperCase(),
      items: itemsObj
    }

    const newOrders = [...orders, newOrder].sort((a, b) => {
      const dateA = new Date(a.date.split('/').reverse().join('-'))
      const dateB = new Date(b.date.split('/').reverse().join('-'))
      if (dateA.getTime() !== dateB.getTime()) return dateA - dateB
      if (a.hour !== b.hour) return a.hour - b.hour
      return a.name.localeCompare(b.name)
    })

    onSave(newOrders)
    setName('')
    setHour(new Date().getHours())
    setItems([])
    alert('Commande enregistrée avec succès')
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Informations Client</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Nom</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Heure (0-23)</label>
            <input
              type="number"
              min="0"
              max="23"
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Articles</h2>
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

        {items.length > 0 && (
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
                {items.map((item, index) => (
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

      <button
        onClick={saveOrder}
        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
      >
        Enregistrer la commande
      </button>
    </div>
  )
}
