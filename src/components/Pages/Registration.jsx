import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const Registration = () => {
    const {createUser,updateUser} = useContext(AuthContext);
    const handleRegister = e =>{
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;

        createUser(email,password)
        .then((result)=>{
          updateUser(name,photo)
          .then(()=>{         
            const Name = result.user?.displayName;
          const Image = result.user?.photoURL;
          const email = result.user?.email;
          const creationAt = result.user?.metadata?.creationTime;
          const userInfo = {email,Name,Image,creationAt}

          fetch('http://localhost:5000/users',{
              method:'POST',
              headers:{
                  'content-type':'application/json'
              },
              body:JSON.stringify(userInfo)
          })
          .then(res=> res.json())
          .then(data=>{
            if(data.acknowledged){
              alert('Registration Successfully')
            }
              form.reset()
          })

  return null;
};

export default Registration;
