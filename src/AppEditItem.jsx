import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ItemService } from './services/itemService'

const itemService = new ItemService()

export default function AppEditItem() {
  const [item, setItem] = useState({})
  const [originalItem, setOriginalItem] = useState({})

  const { itemId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    itemService.getItem(itemId).then((itemFetched) => {
      setItem({ ...itemFetched })
      setOriginalItem({ ...itemFetched })
    })
  }, [])

  async function handleSubmitChanges(event) {
    event.preventDefault()
    const name = event.target.itemName.value
    if (!name) return
    const quantity = event.target.itemQuantity.value
    const newItem = { ...item, name, quantity: quantity ? Number(quantity) : item.quantity }
    await itemService.updateItem(newItem)
    navigate('/')
  }

  async function handleDelete(item) {
    const confirm = window.confirm(`¿Borrar '${item.name}' de la lista?`)
    if (confirm) {
      await itemService.deleteItem(item.id)
      navigate('/')
    }
  }

  function handleDiscard() {
    // Comprueba si hay cambios sin guardar
    const hasChanges =
      item.name !== originalItem.name || item.quantity !== originalItem.quantity

    if (hasChanges) {
      const action = window.confirm(
        '¿Seguro que deseas descartar los cambios?\nAcepta para descartar, Cancela para volver.'
      )
      if (action) navigate('/')
    } else {
      navigate('/')
    }
  }

  function setName(name) {
    setItem({ ...item, name })
  }

  function setQuantity(quantity) {
    setItem({ ...item, quantity })
  }

  return (
    <div
      id="app-item-edit"
      className="container vh-100 d-flex flex-column gap-3 justify-content-center align-items-center"
    >
      <h1 className="text-primary">
        <i className="bi bi-pencil-square"></i> Editar producto
      </h1>
      <form action="#" id="itemForm" onSubmit={handleSubmitChanges} className="container">
        <div className="d-flex flex-column gap-2 align-items-center">
          <div className="input-group">
            <span className="input-group-text text-primary col-2">
              <i className="bi bi-pencil-square"> Producto:</i>
            </span>
            <input
              type="text"
              id="itemName"
              name="itemName"
              required
              autoComplete="off"
              className="form-control"
              placeholder="producto..."
              onChange={(e) => setName(e.target.value)}
              value={item.name ?? ''}
            />
          </div>
          <div className="input-group">
            <span className="input-group-text text-primary col-2">
              <i className="bi bi-hash"> Cantidad:</i>
            </span>
            <input
              type="number"
              id="itemQuantity"
              name="itemQuantity"
              autoComplete="off"
              min="1"
              className="form-control"
              placeholder="cantidad..."
              onChange={(e) => setQuantity(e.target.value)}
              value={item.quantity ?? ''}
            />
          </div>
          <div className="d-flex gap-2">
            <button
              id="btnDelete"
              title="Borrar"
              type="button"
              className="btn btn-danger"
              onClick={() => handleDelete(item)}
            >
              <i className="bi bi-trash"> Borrar</i>
            </button>
            <button id="btnSave" title="Guardar" className="btn btn-primary">
              <i className="bi bi-save"> Guardar cambios</i>
            </button>
            <button
              id="btnDiscard"
              type="button"
              className="btn btn-secondary"
              onClick={handleDiscard}
            >
              <i className="bi bi-arrow-left"> Volver</i>
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
