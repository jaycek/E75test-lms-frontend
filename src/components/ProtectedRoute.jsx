import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { checkUser } from "../services/userapi";
import apiClient from "../services/axiosConfig";

export default function ProtectedRoute({ children }) {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await checkUser()
        console.log(response)
        setIsAuth(true)
      } catch (err) {
        console.log(err)
        navigate("/login")
      } finally {
        setLoading(false)
      }
    }

    verifyUser()
  }, [navigate])

  if (loading) return <p>Checking auth...</p>

  if (!isAuth) return null

  return children
}