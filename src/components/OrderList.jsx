import React, { useMemo } from 'react'

export default function OrderList({ orders }) {
  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => {
      if (a.hour !== b.hour) return a.hour - b.hour
      return a.name.localeCompare(b.name)
    })
  }, [orders])

  const groupedByHour = useMemo(() => {
    const groups = {}
    sortedOrders.forEach(order => {
      if (!groups[order.hour]) {
        groups[order.hour] = []
      }
      groups[order.hour].push(order)
    })
    return groups
  }, [sortedOrders])

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Liste des Commandes</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Aucune commande enregistrée</p>
      ) : (
        <div className="space-y-6">
          {Object.keys(groupedByHour).sort((a, b) => parseInt(a) - parseInt(b)).map(hour => (
            <div key={hour} className="border rounded-lg overflow-hidden">
              <div className="bg-blue-50 px-4 py-3 font-semibold text-blue-900">
                {hour}h
              </div>
              <table className="w-full">
                <tbody>
                  {groupedByHour[hour].map((order, index) => (
                    <React.Fragment key={index}>
                      <tr className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3">{order.date}</td>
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
                      {order.observations && (
                        <tr className="border-t bg-yellow-50">
                          <td colSpan="3" className="px-4 py-2">
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Observations:</span> {order.observations}
                            </p>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
