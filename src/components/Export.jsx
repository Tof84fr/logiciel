import React from 'react'

export default function Export({ orders }) {
  const downloadJSON = () => {
    const dataStr = JSON.stringify(orders, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `commandes_${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const downloadCSV = () => {
    let csvContent = 'Date,Heure,Nom,Article,Quantité\n'

    orders.forEach(order => {
      Object.entries(order.items).forEach(([item, qty]) => {
        csvContent += `${order.date},${order.hour}h,${order.name},"${item}",${qty}\n`
      })
    })

    const dataBlob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `commandes_${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Télécharger les Données</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucune commande à télécharger</p>
      ) : (
        <div className="flex gap-4">
          <button
            onClick={downloadJSON}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
          >
            Télécharger JSON
          </button>
          <button
            onClick={downloadCSV}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            Télécharger CSV
          </button>
        </div>
      )}

      <div className="mt-6 pt-6 border-t space-y-2 text-sm text-gray-600">
        <p><strong>JSON:</strong> Format complet avec tous les détails, idéal pour importer ailleurs</p>
        <p><strong>CSV:</strong> Format tableur compatible avec Excel, Google Sheets, etc.</p>
      </div>
    </div>
  )
}
