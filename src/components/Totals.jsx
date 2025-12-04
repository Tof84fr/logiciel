import React, { useMemo } from 'react'
import { Tab } from '@headlessui/react'

export default function Totals({ orders }) {
  const totalsByItem = useMemo(() => {
    const totals = {}
    orders.forEach(order => {
      Object.entries(order.items).forEach(([item, qty]) => {
        totals[item] = (totals[item] || 0) + qty
      })
    })
    return Object.entries(totals).sort((a, b) => a[0].localeCompare(b[0]))
  }, [orders])

  const totalsByDate = useMemo(() => {
    const totals = {}
    orders.forEach(order => {
      if (!totals[order.date]) {
        totals[order.date] = {}
      }
      Object.entries(order.items).forEach(([item, qty]) => {
        totals[order.date][item] = (totals[order.date][item] || 0) + qty
      })
    })
    return totals
  }, [orders])

  const grandTotal = useMemo(() => {
    return orders.reduce((total, order) => {
      return total + Object.values(order.items).reduce((sum, qty) => sum + qty, 0)
    }, 0)
  }, [orders])

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Statistiques</h2>

      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-lg bg-gray-100 p-1 mb-6">
          <Tab
            className={({ selected }) =>
              `w-full rounded-lg py-2 text-sm font-medium ${
                selected
                  ? 'bg-white shadow text-blue-700'
                  : 'text-gray-600 hover:bg-white/50'
              }`
            }
          >
            Par Article
          </Tab>
          <Tab
            className={({ selected }) =>
              `w-full rounded-lg py-2 text-sm font-medium ${
                selected
                  ? 'bg-white shadow text-blue-700'
                  : 'text-gray-600 hover:bg-white/50'
              }`
            }
          >
            Par Jour
          </Tab>
          <Tab
            className={({ selected }) =>
              `w-full rounded-lg py-2 text-sm font-medium ${
                selected
                  ? 'bg-white shadow text-blue-700'
                  : 'text-gray-600 hover:bg-white/50'
              }`
            }
          >
            Total Général
          </Tab>
        </Tab.List>

        <Tab.Panels>
          <Tab.Panel>
            <div className="overflow-x-auto">
              {totalsByItem.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucune donnée disponible</p>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Article</th>
                      <th className="px-4 py-3 text-left font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {totalsByItem.map(([item, total]) => (
                      <tr key={item} className="border-t">
                        <td className="px-4 py-3">{item}</td>
                        <td className="px-4 py-3 font-semibold text-blue-600">{total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </Tab.Panel>

          <Tab.Panel>
            <div className="overflow-x-auto">
              {Object.keys(totalsByDate).length === 0 ? (
                <p className="text-gray-500 text-center py-8">Aucune donnée disponible</p>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Date</th>
                      <th className="px-4 py-3 text-left font-semibold">Article</th>
                      <th className="px-4 py-3 text-left font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(totalsByDate)
                      .sort((a, b) => {
                        const dateA = new Date(a[0].split('/').reverse().join('-'))
                        const dateB = new Date(b[0].split('/').reverse().join('-'))
                        return dateA - dateB
                      })
                      .map(([date, items]) =>
                        Object.entries(items)
                          .sort((a, b) => a[0].localeCompare(b[0]))
                          .map(([item, total], index) => (
                            <tr key={`${date}-${item}`} className="border-t">
                              {index === 0 && (
                                <td
                                  className="px-4 py-3 font-medium"
                                  rowSpan={Object.keys(items).length}
                                >
                                  {date}
                                </td>
                              )}
                              <td className="px-4 py-3">{item}</td>
                              <td className="px-4 py-3 font-semibold text-blue-600">{total}</td>
                            </tr>
                          ))
                      )}
                  </tbody>
                </table>
              )}
            </div>
          </Tab.Panel>

          <Tab.Panel>
            <div className="text-center py-12">
              <div className="text-6xl font-bold text-blue-600 mb-4">{grandTotal}</div>
              <div className="text-xl text-gray-600">Articles commandés au total</div>
            </div>
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}
