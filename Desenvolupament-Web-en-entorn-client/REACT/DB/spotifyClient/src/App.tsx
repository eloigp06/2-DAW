import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import HeaderCard from './Components/Header/HeaderCard'
import { ENV } from './Config/env'
import { getUser } from './Data/user'
import Play from './Pages/Authenticated/Play'
import Menu from './PageStructure/menu/menu'
import SongManagment from './Pages/Admin/SongManagment'
import TrackManagment from './Pages/Admin/TrackManagment'
import Admin from './Pages/Admin/Admin'
import PlayListManagment from './Pages/Admin/PlayListManagment'
import ArtistManagment from './Pages/Admin/ArtistManagment'
import UserManagment from './Pages/Admin/UserManagment'
import HistoryManagment from './Pages/Admin/HistoryManagment'
import Public from './Pages/Public/Public'
import HisyotyPage from './Pages/Authenticated/HisyotyPage'
import PlayListsPage from './Pages/Authenticated/PlayListsPage'


interface GetUser {
  data: {
    email: string
  }
}

function App() {
  const [user, setUser] = useState('')

  useEffect(() => {
    async function carregarUsuari() {
      const resposta = await fetch(`${ENV.API_BASE_URL}/users/${getUser()}`)
      const resultat = await resposta.json() as GetUser
      setUser(resultat.data.email)
    }

    carregarUsuari()
  }, [])

  return (
    <BrowserRouter>
      <HeaderCard
        headerInfo={{
          user,
          data: new Date().toLocaleDateString('ca-ES'),
        }}
      />
      <Menu />
      <Routes>
        <Route path="/Public" element={<Public />}></Route>
        <Route path="/Play" element={<Play />}></Route>
        <Route path="/PlayListsPage" element={<PlayListsPage />}></Route>
        <Route path="/HisyotyPage" element={<HisyotyPage />}></Route>
        <Route path="/Admin" element={<Admin />} ></Route>
        <Route path="/PlayListManagment" element={<PlayListManagment />} ></Route>
        <Route path="/ArtistManagment" element={<ArtistManagment />} ></Route>
        <Route path="/UserManagment" element={<UserManagment />} ></Route>
        <Route path="/HistoryManagment" element={<HistoryManagment />} ></Route>
        <Route path="/SongManagment" element={<SongManagment/>} ></Route>
        <Route path="/TrackManagment" element={<TrackManagment />} ></Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App