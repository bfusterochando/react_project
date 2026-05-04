import { useEffect, useState } from 'react'

import ThemeSwitcher from './components/ThemeSwitcher'
import ItemInputForm from './components/ItemInputForm'
import ItemList from './components/ItemList'
import ItemListFilters from './components/ItemListFilters'
import { ItemService } from './services/itemService'

const itemService = new ItemService()

export default function AppList() {
  const [itemList, setItemList] = useState([])
  const [filters, setFilters] = useState({ name: '', checked: false })

  // Carga la lista al montar el componente
  useEffect(() => {
    loadList()
  }, [])

  async function loadList() {
    const list = await itemService.getList()
    setItemList(list)
  }

  // Aplica los filtros sobre la lista actual
  function getFilteredList(list) {
    let filteredList = [...list]
    if (filters.name.length > 0 || filters.checked) {
      filteredList = list.filter((item) => {
        let result = item.name.toUpperCase().includes(filters.name.toUpperCase())
        if (filters.checked) result = result && !item.checked
        return result
      })
    }
    return filteredList
  }

  async function handleFilters(name, checked) {
    const newFilters = { name, checked }
    setFilters(newFilters)
    const list = await itemService.getList()
    // Aplica los nuevos filtros inmediatamente con los valores recibidos
    let filteredList = [...list]
    if (name.length > 0 || checked) {
      filteredList = list.filter((item) => {
        let result = item.name.toUpperCase().includes(name.toUpperCase())
        if (checked) result = result && !item.checked
        return result
      })
    }
    setItemList(filteredList)
  }

  async function handleAddItem(item) {
    await itemService.addItem(item)
    const list = await itemService.getList()
    setItemList(getFilteredList(list))
  }

  async function handleChecked(item) {
    const updatedItem = { ...item, checked: !item.checked }
    await itemService.updateItem(updatedItem)
    const list = await itemService.getList()
    setItemList(getFilteredList(list))
  }

  async function handleDelete(item) {
    const confirm = window.confirm(`¿Borrar '${item.name}' de la lista?`)
    if (confirm) {
      await itemService.deleteItem(item.id)
      const list = await itemService.getList()
      setItemList(getFilteredList(list))
    }
  }

  return (
    <div id="app">
      <div id="app-header" className="container d-flex justify-content-between align-items-center">
        <div className="display-5 text-primary">
          <em>
            <i className="bi bi-bag-check-fill"></i> Lista de la compra
          </em>
        </div>
        <ThemeSwitcher />
      </div>

      <ItemInputForm addCallback={handleAddItem} />

      <ItemList
        itemList={itemList}
        filters={filters}
        deleteCallback={handleDelete}
        checkCallback={handleChecked}
      />

      <ItemListFilters filterCallback={handleFilters} />
    </div>
  )
}
