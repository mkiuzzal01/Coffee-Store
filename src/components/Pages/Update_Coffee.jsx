import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const Update_Coffee = () => {
    const coffee = useLoaderData();
    const {_id,name,supplier,quantity,test,category,details,photo,price} = coffee;

    const handleUpdateCoffee = event =>{
        event.preventDefault()
        const form = event.target;
        const name = form.name.value;
        const supplier = form.Supplier.value;
        const quantity = form.Quantity.value;
        const test = form.Test.value;
        const category = form.Category.value;
        const details = form.Details.value;
        const photo = form.Photo.value;
        const price = form.Price.value;
        const coffeeInfo = {name,supplier,quantity,test,category,details,photo,price}
        console.log(coffeeInfo);
        fetch(`http://localhost:5000/coffee/${_id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(coffeeInfo)
        })
        .then(res=> res.json())
        .then(data=>{
            if(data.modifiedCount>0){
                Swal.fire({
                    title: 'Success!',
                    text: 'Coffee Updated Successfully!',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                  })
            }
            form.reset();
        })
    }

    return null;
};

export default Update_Coffee;