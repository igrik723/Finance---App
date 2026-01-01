import { BrowserRouter } from "react-router-dom"
import { AppRouter } from "./components/Routes/AppRouter"
import './App.css'
import { useDispatch } from "react-redux"
import { useAuth } from "./hooks/useAuth"
import { useEffect } from "react"
import { setAuth } from "./slices/AuthSlice"

function App() {
  const { data } = useAuth()
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(setAuth(data?.data.isAuth))
  }, [data, dispatch])

  return ( 
      <BrowserRouter>
          <AppContent/>
      </BrowserRouter>
  )
}

function AppContent() {
  return (
      <div className="App">
            <AppRouter/>
      </div>
  )
}

export default App
