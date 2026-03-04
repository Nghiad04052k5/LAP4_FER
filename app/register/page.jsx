"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "lib/supabase"

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = async (e) => {
    e.preventDefault()

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      alert(error.message)
      return
    }

    alert("Đăng ký thành công!")
    router.push("/login")
  }

  return (
    <form onSubmit={handleRegister}>
      <h2 style={{ fontSize: "30px",  marginBottom: "33px", marginLeft: "430px", marginTop: "60px",}}>
        Register
      </h2>

      {/* Email */}
      <div
        style={{ display: "flex",alignItems: "center",marginBottom: "15px",}}>
        <label
          style={{width: "120px",fontSize: "16px", fontWeight: "500", marginLeft: "110px",}}>
          Enter Email
        </label>

        <input type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Nhập email"
          style={{  flex: 1, marginRight: "1000px", padding: "8px 12px",  fontSize: "14px", borderRadius: "6px", border: "1px solid #ccc", }}/>
      </div>

      {/* Password */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px", }}>
        <label style={{ width: "120px",  fontSize: "16px", fontWeight: "500",  marginLeft: "110px",  }} >
          Enter Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ flex: 1,  marginRight: "1000px", padding: "8px 12px",fontSize: "14px",  borderRadius: "6px", border: "1px solid #ccc", }} />
      </div>

      {/* Button */}
      <button
        type="submit"
        style={{width: "10%",  marginLeft: "165px",marginTop: "20px", padding: "8px", fontSize: "15px", borderRadius: "6px", border: "1px solid #ccc", cursor: "pointer", }}>
        Register
      </button>
    </form>
  )
}