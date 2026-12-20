
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight, ShieldCheck, ShoppingBag, Footprints } from 'lucide-react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()


const handleLogin = (e) => {
  e.preventDefault()

  setError('')
  setLoading(true)

  fetch('http://localhost:3000/users')
    .then((response) => response.json())

    .then((users) => {
      const user = users.find(
        (item) => item.email === email && item.password === password)

      if (!user) {
        setError('Invalid email or password')
        return
      }

      const loggedInUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }

      if (user.role === 'admin') {
        localStorage.setItem('admin', JSON.stringify(loggedInUser))
        window.dispatchEvent(new Event('adminChanged'))
        navigate('/dashboard')
      }

      else if (user.role === 'user') {
        localStorage.setItem('user', JSON.stringify(loggedInUser))
        window.dispatchEvent(new Event('userChanged'))
        navigate('/')
      }

      else {
        setError('Invalid account role')
      }
    })

    .catch(() => {
      setError('Unable to connect to server')
    })

    .finally(() => {
      setLoading(false)
    })
}


  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-3 md:p-6">

      <div className="w-full max-w-[1500px] min-h-[700px] bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="bg-[#171717] text-white flex flex-col justify-between p-8 md:p-12 lg:p-16">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-amber-500 rounded-xl flex items-center justify-center">
              <Footprints size={25} className="text-black" />
            </div>

            <span className="text-2xl font-black tracking-widest">
              SHOE<span className="text-amber-500">CRAFT</span>
            </span>
          </Link>

          <div className="py-10">

            <p className="text-amber-500 text-xs font-bold tracking-[5px] mb-6">
              DISCOVER YOUR STYLE
            </p>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight">
              STEP INTO
              <br />
              <span className="text-amber-500">SOMETHING</span>
              <br />
              DIFFERENT.
            </h1>

            <p className="text-gray-400 mt-7 max-w-md text-sm leading-7">
              Every step tells a story. Discover footwear
              that combines comfort, confidence and
              individuality. Find your perfect pair.
            </p>

            <div className="flex flex-wrap gap-3 mt-10">

              <div className="border border-white/10 bg-white/5 rounded-full px-5 py-3 flex items-center gap-2">
                <ShoppingBag size={16} className="text-amber-500" />
                <span className="text-xs text-gray-300">Premium Collection</span>
              </div>

              <div className="border border-white/10 bg-white/5 rounded-full px-5 py-3 flex items-center gap-2">
                <ShieldCheck size={16} className="text-amber-500" />
                <span className="text-xs text-gray-300">Trusted Shopping</span>
              </div>

            </div>

          </div>

          <div className="border-t border-white/10 pt-6 flex justify-between">
            <p className="text-xs text-gray-500">WALK YOUR WAY.</p>
            <p className="text-xs text-gray-500">EST. SHOECRAFT</p>
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="bg-[#faf9f6] flex items-center justify-center px-6 py-12 md:px-12 lg:px-16">

          <div className="w-full max-w-md">

            <div className="mb-10">

              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-7">
                <ShoppingBag size={26} className="text-amber-800" />
              </div>

              <p className="text-xs font-bold tracking-widest text-amber-700 mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-4xl md:text-5xl font-black text-neutral-900">
                SIGN IN<span className="text-amber-600">.</span>
              </h2>

              <p className="text-gray-500 mt-4 text-sm">
                Your next favourite pair is waiting.
                Sign in to continue shopping with ShoeCraft.
              </p>

            </div>

            {/* LOGIN FORM */}

            <form onSubmit={handleLogin} className="space-y-6">

              {/* EMAIL */}

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                />
              </div>

              {/* PASSWORD */}

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 pr-14 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>
              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
                  {error}
                </p>
              )}

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-neutral-950 text-white rounded-xl py-4 px-6 font-bold text-sm flex items-center justify-center gap-3 hover:bg-amber-800 transition disabled:opacity-60"
              >

                {loading ? (
                  'Signing In...'
                ) : (
                  <>
                    Sign In To Your Account
                    <ArrowRight size={19} />
                  </>
                )}

              </button>

            </form>

            {/* REGISTER */}

            <div className="mt-9 text-center">

              <p className="text-sm text-gray-500">
                Don't have an account?

                <Link
                  to="/register"
                  className="font-bold text-neutral-900 hover:text-amber-700 ml-2"
                >
                  Create Account
                </Link>
              </p>

            </div>

            {/* BOTTOM */}

            <div className="mt-12 pt-6 border-t border-gray-200 flex items-center justify-center gap-2">

              <ShieldCheck size={16} className="text-amber-700" />

              <p className="text-xs text-gray-400">
                Your shopping journey starts here.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Login
