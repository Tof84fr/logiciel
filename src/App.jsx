import React, { useState, useEffect } from 'react'
import { Tab } from '@headlessui/react'
import AddOrder from './components/AddOrder'
import OrderList from './components/OrderList'
import ModifyOrder from './components/ModifyOrder'
import Totals from './components/Totals'
import Export from './components/Export'

function App() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders')
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders))
      } catch (err) {
        console.error('Error loading orders:', err)
      }
    }
  }, [])

  const saveOrders = (newOrders) => {
    setOrders(newOrders)
    localStorage.setItem('orders', JSON.stringify(newOrders))
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Gestionnaire de Commandes
      </h1>

      <Tab.Group>
        <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/20 p-1 mb-8 max-w-3xl mx-auto">
          {({ selectedIndex }) => (
            <>
              <Tab
                className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  } focus:outline-none focus:ring-2 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400`
                }
              >
                Ajouter Client
              </Tab>
              <Tab
                className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  } focus:outline-none focus:ring-2 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400`
                }
              >
                Liste Clients
              </Tab>
              <Tab
                className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  } focus:outline-none focus:ring-2 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400`
                }
              >
                Modifier/Supprimer
              </Tab>
              <Tab
                className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  } focus:outline-none focus:ring-2 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400`
                }
              >
                Totaux
              </Tab>
              <Tab
                className={({ selected }) =>
                  `w-full rounded-lg py-2.5 text-sm font-medium leading-5 ${
                    selected
                      ? 'bg-white shadow text-blue-700'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  } focus:outline-none focus:ring-2 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400`
                }
              >
                Télécharger
              </Tab>
            </>
          )}
        </Tab.List>

        <Tab.Panels className="max-w-6xl mx-auto">
          <Tab.Panel>
            <AddOrder orders={orders} onSave={saveOrders} />
          </Tab.Panel>

          <Tab.Panel>
            <OrderList orders={orders} />
          </Tab.Panel>

          <Tab.Panel>
            <ModifyOrder orders={orders} onSave={saveOrders} />
          </Tab.Panel>

          <Tab.Panel>
            <Totals orders={orders} />
          </Tab.Panel>

          <Tab.Panel>
            <Export orders={orders} />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  )
}

export default App