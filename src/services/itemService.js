const API_URL = 'http://localhost:3000/items'

export class ItemService {
  async getList() {
    const res = await fetch(API_URL)
    return await res.json()
  }

  async getItem(itemId) {
    const res = await fetch(`${API_URL}/${itemId}`)
    return await res.json()
  }

  async addItem(item) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    })
    return await res.json()
  }

  async deleteItem(itemId) {
    await fetch(`${API_URL}/${itemId}`, {
      method: 'DELETE'
    })
  }

  async updateItem(item) {
    const res = await fetch(`${API_URL}/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    })
    return await res.json()
  }
}
