const API = "http://127.0.0.1:8000/api";

export const api = {
  // Auth
  register: (data) => fetch(`${API}/auth/register/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),

  login: (data) => fetch(`${API}/auth/login/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),

  // Houses
  getHouses: () => fetch(`${API}/houses/`).then(r => r.json()),
  addHouse: (data) => fetch(`${API}/houses/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),
  updateHouse: (id, data) => fetch(`${API}/houses/${id}/`, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteHouse: (id) => fetch(`${API}/houses/${id}/`, { method: 'DELETE' }),

  // Bookings
  getBookings: () => fetch(`${API}/bookings/`).then(r => r.json()),
  addBooking: (data) => fetch(`${API}/bookings/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),
  updateBooking: (id, data) => fetch(`${API}/bookings/${id}/`, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),

  // Chat
  getMessages: (channel) => fetch(`${API}/messages/?channel=${channel}`).then(r => r.json()),
  sendMessage: (data) => fetch(`${API}/messages/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),

  // Resources
  getResources: () => fetch(`${API}/resources/`).then(r => r.json()),
  addResource: (data) => fetch(`${API}/resources/`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(r => r.json()),
};