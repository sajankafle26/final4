"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
 

function page() {
  const { register, handleSubmit, reset ,setValue} = useForm();
  let [user, setUser] = useState([]);
  let [edit, setEdit] = useState(null);
  let getUsers = () => {
    axios.get("/api/user").then((res) => {
      setUser(res.data.users);
    });
  };
  useEffect(() => {
    getUsers();
  }, []);

  let onSubmit = (data) => {
    if(edit)
{
      axios.put(`/api/user/${edit._id}`,data);
      setEdit(null);
      toast.success('Update Data  successfully!');
      getUsers();
      reset();
      return;

}  
else
  {
axios.post("/api/user",data);
    reset();
    toast.success('inser Data  successfully!');
    getUsers();
  };
}
  let deleteID = (id) => {
    console.log(id);
    axios.delete(`/api/user/${id}`);
    toast.success('Delete Data  successfully!');
    getUsers();
  };
  let editId = (data) => {
     setEdit(data);
     console.log(edit);
     setValue("name", data.name);
     setValue("email", data.email);
  };
  return (
    <>
      <section>
        <div className="w-1/2 mx-auto p-2 shadow">
          <h2>Simple CRUD</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="py-2 space-x-3">
              <input
                className="border p-2"
                placeholder="Enter Name"
                {...register("name")}
              />

              <input
                className="border p-2"
                placeholder="Enter Email"
                {...register("email")}
              />

              <button className="bg-amber-700 text-white p-2"> {edit ? "Update" : "Send"}</button>
            </div>
          </form>

          <h2>User List</h2>

          <table className="w-full">
            <thead>
            <tr className="border p-2 ">
              <td className="p-2 border">S.no</td>
              <td className="p-2 border">Name</td>
              <td className="p-2 border">Email</td>
              <td className="p-2 border">Action</td>
            </tr>
            </thead>
            <tbody>
            {user.map(a => (
              <tr key={a._id} className="border p-2 ">
                <td className="p-2 border">{a._id}</td>
                <td className="p-2 border">{a.name}</td>
                <td className="p-2 border">{a.email}</td>
                <td className="p-2 border">
                  <button className="bg-green-600 text-white p-2 me-2" onClick={()=>editId(a)}>Edit</button>
                  <button className="bg-red-600 text-white p-2" onClick={()=>deleteID(a._id)}>Delete</button>
                </td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
        <ToastContainer />
      </section>
    </>
  );
}

export default page;
