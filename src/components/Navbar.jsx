import { Link, useNavigate } from 'react-router-dom'


export default function Navbar() {
    const navigate = useNavigate()
    const token = localStorage.getItem('token')


    const logout = () => {
        localStorage.clear()
        navigate('/')
    }


    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-xl-2">
                        <nav className="bg-body-tertiary text-white p-2 flex justify-between fixed-top ">
                            <h1 className="font-bold text-dark">🔐 BasicSafe</h1>
                            {token && (
                                <div className="space-x-4 " style={{marginLeft:"85px"}}>
                                    <Link to="/dashboard" className=' fs-5' style={{letterSpacing:"1px", color:"gray"}}>Dashboard</Link>
                                    <Link to="/sos " className=' fs-5' style={{letterSpacing:"1px",color:"gray", marginLeft:"20px"}}>SOS</Link>
                                    <Link to="/admin" className=' fs-5' style={{letterSpacing:"1px",color:"gray", marginLeft:"20px"}}>Admin</Link>
                                    <button onClick={logout} className=" btn btn-dark fw-bold mx-5 loginbutton1" style={{letterSpacing:"1px"}}>Logout</button>
                                </div>
                            )}
                        </nav>
                    </div>
                </div>
            </div>
        </>
    )
}