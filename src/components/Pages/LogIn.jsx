import { useContext } from "react";
import { Link, json } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const LogIn = () => {
  const {logIn} = useContext(AuthContext); 
    const handleLogin = e =>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        logIn(email,password)
        .then(result=>{
          const lastSign = result.user?.metadata?.lastSignInTime;
          const newInfo = {email,lastSign};

          fetch('http://localhost:5000/users',{
            method:'PATCH',
            headers:{
              'content-type':'application/json',
            },
            body:JSON.stringify(newInfo)
          })
          
          .then(res=> res.json())
          .then(data=>{
            if(data.matchedCount>0){
              alert('SignIn Successful');
              form.reset();
            }
          })
          console.log(result)
        })
        .catch(error=>{

  return null;
};

export default LogIn;
