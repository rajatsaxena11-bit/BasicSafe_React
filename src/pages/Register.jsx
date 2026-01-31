import { useNavigate } from 'react-router-dom'


export default function Register() {
    const navigate = useNavigate()


    return (
        <div className="h-screen">
            <div className="p-6 mx-5 ">
                <h2 className="text-xl mb-4">Register</h2>
                <input className="border p-2  mb-2 form-control inputlogin1" placeholder="Name" />
                <input className="border p-2  mb-2 form-control inputlogin1" placeholder="Email" />
                <input className="border p-2  mb-2 form-control inputlogin1" placeholder="Password" />
                <button onClick={() => navigate('/')} className="bg-black text-white w-full p-2 buttonclass">Create Account</button>
            </div>
        </div>
    )
}