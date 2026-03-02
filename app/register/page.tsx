export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100 px-4">
      <div className="w-[470px] h-[300px] bg-white p-10 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">Register</h1>

        <form className="space-y-5">
          <div>
            <label htmlFor="email" style={{ marginLeft: "10px", marginBottom: "7px" }} className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Nhập email"
              className="w-[430px] box-border border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" style={{ marginLeft: "10px", marginBottom: "7px", padding:'1%' }}
            />
          </div>

          <div>
            <label htmlFor="password" style={{ marginLeft: "10px", marginBottom: "7px" }} className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Nhập mật khẩu"
              className="w-[430px] box-border border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" style={{ marginLeft: "10px", marginBottom: "7px", padding:'1%' }}
            />
          </div>

          <button
            type="submit"
            className="w-[430px] box-border border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500" style={{ marginLeft: "10px", marginBottom: "7px", padding:'1%', marginTop:'12px' }}
          >
            Đăng ký
          </button>
        </form>

        <div className="flex justify-between text-sm mt-4">
          <a href="#" className="text-purple-600 hover:underline" style={{ marginLeft:'16px', marginTop:'12px'}}>Forget password</a>
          <a href="#" className="text-purple-600 hover:underline" style={{ marginRight: '29px', marginTop: '12px'}}>Login</a>
        </div>
      </div>
    </div>
  )
}