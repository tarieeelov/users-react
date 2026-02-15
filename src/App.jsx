import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import UsersPage from "./pages/UsersPage.jsx"
import UserDetails from "./pages/UserDetails.jsx"

export default function App(){
  return (
    <div className="app">
      <div className="container">
        <div className="app__top">
          <h1 className="app__title">Users</h1>
        </div>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}
