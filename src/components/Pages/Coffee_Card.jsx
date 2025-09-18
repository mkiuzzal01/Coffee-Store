import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const Coffee_Card = ({coffee,coffees,setCoffees}) => {
  const {_id ,photo, price, quantity, name } = coffee;

  const handleDelete = _id =>{
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
         fetch(`http://localhost:5000/coffee/${_id}`,{
            method:'DELETE',
         })
         .then(res=> res.json())
         .then(data=>{
            if(data.deletedCount>0){
                Swal.fire({
                    title: "Deleted!",
                    text: "Your Coffee has been deleted.",
                    icon: "success"
                 });
            const remaining = coffees.filter(cof=> cof._id !== _id);
            setCoffees(remaining);

  return null;
};

export default Coffee_Card;
