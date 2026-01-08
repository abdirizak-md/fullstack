import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import { IoEye, IoEyeOff } from "react-icons/io5";

export function Login() {
    const [password, setPassword] = useState('password');

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);


    const {login, user} = useUser(); 
    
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
            const {data} = await axios.post('/api/user/login-user', formData);
            // console.log(data); 
            toast.success("successfully Logged")   
            setLoading(false);
            
            login(data, data.expiresIn);
            
            navigate('/');
            
        } catch (error) {
          setLoading(false);
          toast.error(error.response.data);
            console.error(error);
            
        }
    }

  return (
    <div className="h-screen flex justify-center items-center">        
        <Card className="w-full max-w-sm">
        <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>
            Enter your email below to login to your account
            </CardDescription>
            <CardAction>
            <Button variant="link">Sign Up</Button>
            </CardAction>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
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
                    <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                    Forgot your password?
                    </a>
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
                <Button type="submit" className="w-full">
                {loading ? "Logging..." : "Login"}
                </Button>
                <Button variant="outline" className="w-full">
                Login with Google
                </Button>
            </CardFooter>
            </form>
        </CardContent>
        </Card>
    </div>
  )
}
