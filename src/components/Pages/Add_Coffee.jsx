import Swal from 'sweetalert2'

const Add_Coffee = () => {

    const handleAddCoffee = event =>{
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
        // console.log(coffeeInfo);

        fetch('http://localhost:5000/coffee',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(coffeeInfo)
        })
        .then(res=> res.json())
        .then(data=>{
            if(data.insertedId){
                Swal.fire({
                    title: 'Success!',
                    text: 'Data Added Successfully!',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                  })
            }
            form.reset();
            console.log(data);
        })
    }

  return null;
};

export default Add_Coffee;
