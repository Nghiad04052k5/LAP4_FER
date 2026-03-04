"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        router.push("/dashboard")
      }
    })
  }, [router])
  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      alert("Please enter both email and password.")
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      alert(error.message)
      return
    }

    router.push("/dashboard")
  }

  return (
    <form onSubmit={handleLogin}>
      <h2 className="LoginTitle" style={{fontSize:"30px", marginBottom:"33px", marginLeft:"430px", marginTop:"60px"}}>Đăng nhập</h2>

      <div style={{display: "flex",alignItems: "center", marginBottom: "15px",}}>
      <label style={{width: "120px",fontSize: "16px",fontWeight: "500",marginLeft:"110px",}}>
         Enter Email
      </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Nhập email"
          style={{flex: 1,marginRight:"1000px",padding: "8px 12px",fontSize: "14px",borderRadius: "6px",border: "1px solid #ccc",}}/>
      </div>
      <div style={{display: "flex",alignItems: "center", marginBottom: "15px",}}>
      <label style={{width: "120px",fontSize: "16px",fontWeight: "500",marginLeft:"110px",}}>
         Enter Password
      </label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      </div>

      <button
          type="submit"
          style={{width: "10%",marginLeft:"165px",marginTop: "20px", padding: "8px",fontSize: "15px",borderRadius: "6px",border: "1px solid #ccc",cursor: "pointer", }}>
          Login
      </button>
    </form>
  )
}