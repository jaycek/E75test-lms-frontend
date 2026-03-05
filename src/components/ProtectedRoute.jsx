import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

export default function ProtectedRoute({ children }) {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/users/checkUser", 
          { withCredentials: true }
        )
        console.log(response)
        setIsAuth(true)
      } catch (err) {
        console.log(err)
        navigate("/login")
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [navigate])

  if (loading) return <p>Checking auth...</p>

  if (!isAuth) return null

  return children
}