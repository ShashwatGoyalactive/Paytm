import { Heading, Subheading, InputBox, Button, BottomWarning } from "../components/index.js";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export function Signin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    return (
         <div className="bg-slate-300 h-screen flex justify-center">
             <div className="flex flex-col justify-center">
               <div className="bg-white rounded-lg w-80 text-center p-2 h-max px-4">
               <Heading label="Sign In" />
               <Subheading label="Enter your credentials to access your account" />
               <InputBox label="Email" placeholder="johndoe@example.com" onChange={(e) => {setEmail(e.target.value);}} />
               <InputBox label="Password" placeholder="" onChange={(e) => {setPassword(e.target.value);}} />
               <Button text= "Sign in" onClick={async () => {
                const response = await axios.post("http://localhost:3000/api/v1/user/signin", { email, password });

                if (response.status === 200) {
                    const { token } = response.data;
                    localStorage.setItem("token", token);
                    navigate("/dashboard");
                }
               }} />
               <BottomWarning label="Don't have an account?" buttonText="Sign up" to="/signup" />
               </div>
             </div>
           </div>
    )
}