import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'


export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()


    const submit = async () => {
        // Dummy login (backend connect later)
        if (email && password) {
            localStorage.setItem('token', 'demo-token')
            navigate('/dashboard')
        }
    }

    return (
        <div className="h-screen flex items-center justify-center divheight" style={{marginLeft:"100px"}}>
            <div className="p-6">
                <h2 className="text-xl mb-4 login">Login</h2>
                <input className="border p-2 mb-2 form-control inputlogin" placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <input type="password" className="border p-2  mb-2 form-control inputlogin" placeholder="Password" onChange={e => setPassword(e.target.value)} />
                <button onClick={submit} className="bg-black text-white w-full p-2 loginbutton">Login</button>
                <p className="mt-2 text-sm loginbutton ">New user? <Link to="/register" className="text-blue-600">Register</Link></p>
            </div>
        </div>
    )
}