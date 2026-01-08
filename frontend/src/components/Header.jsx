import { Link } from 'react-router-dom'
import { useUser } from '../hooks/useUser'

export default function Header() {

    const {user, logout} = useUser();
    

  return (
    <header className='w-full bg-gray-900 text-white p-4 flex justify-around item-center'>
      <div>
        Logo
      </div>

      <nav>
        <ul className='flex space-x-4'>
          { user ?
          <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li className='font-bold'><span>{user?.username}</span></li>
            <button onClick={logout}>Logout</button>
          </>
          :
          <>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/files">Files</Link></li>
          </>
          }
        </ul>
      </nav>
    </header>
  )
}
