import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import axios from 'axios'
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { IoEye, IoEyeOff } from "react-icons/io5"
import { useNavigate } from "react-router-dom"
import { useUser } from "../hooks/useUser"

export function Register() {
  const [password, setPassword] = useState('password');

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const {user} = useUser(); 
        
        useEffect(() => {
            if (user) navigate('/')
        }, [])


    const handleInputChange = (event) => {
        // console.log(formData);
        
        setFormData({
            ...formData,
            [event.target.id]: event.target.value
        })
    }


    const navigate = useNavigate();

    const handleSubmit = async(event) => {
        event.preventDefault();

        setLoading(true);
        try {
            const {data} = await axios.post('/api/user/register-user', formData);
            console.log(data); 
            toast.success("successfully Registered")   
            setLoading(false);   
            
            navigate('/login');
            
        } catch (error) {
          setLoading(false);
          toast.error(error.response.data);
            console.error(error);
            
        }
    }




  return (
    <div className="flex justify-center items-center h-screen">
       <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create new account</CardTitle>
        <CardDescription>
          Create an email and password below to Sign up your account
        </CardDescription>
        <CardAction>
          <Button variant="link">Sign In</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <input
                className="px-2 py-1 rounded-md border"
                id="username"
                type="username"
                placeholder="Username"
                required
                onChange={handleInputChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <input
                className="px-2 py-1 rounded-md border"
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                onChange={handleInputChange}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                
              </div>
              <div className="flex items-center border rounded-md ">
              <input 
                id="password" 
                type={password} 
                required 
                placeholder="********"
                onChange={handleInputChange}
                className="px-2 py-1 w-full outline-none"
                />
                {password === 'password' ? <IoEye className="mx-2" onClick={() => setPassword('text')}/>: <IoEyeOff className="mx-2" onClick={() => setPassword('password')}/>}
              </div>
            </div>
          </div>
          <CardFooter className="flex-col gap-2 mt-5">
            <Button className="w-full" type="submit">
              {loading ? 'Registering...' : "Register"}
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
    </div>
  )
}
