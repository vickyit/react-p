import React, { useState } from 'react'
import useRole from '../hooks/RoleHook'
import RoleForm from '../components/roles/RoleForm';
import RoleList from '../components/roles/RoleList';

export default function RolePage() {
    const {data,create, update, remove, editing, setEditing}
    = useRole();
    const [formKey, setFormKey]= useState(0)
  
    const handleSubmit=async (formData)=>{
       if(editing)
       {
        await update(editing.id, formData);
        setEditing(null);

       }
       else
       {
        const data ={...formData,id:Date.now()}
        await create(data)
       }
      setFormKey(pre=>pre+1);
      console.log(formKey)
    }

  return (
    <>
      <RoleForm key={formKey} onSubmit={handleSubmit} editing={editing}/>
      <RoleList data={data} onDelete={remove} onEdit={setEditing}/>
    </>
  )
}
