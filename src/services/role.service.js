import { STOREGE_KEY } from "../constants/storegekeys"
import { getRequest, setRequest } from "../utils/storegehelper"

const getAll =async() =>{
    return getRequest(STOREGE_KEY.ROLE);
}

const create =async(data)=>{
    const role =getRequest(STOREGE_KEY.ROLE);
    role.push(data);
   setRequest(STOREGE_KEY.ROLE, role)
}
const update =async(id,formdata) =>{
    const role =getRequest(STOREGE_KEY.ROLE);
    const data =role.map(item =>item.id ==id?formdata:item);
    
   setRequest(STOREGE_KEY.ROLE, data)
}

const remove =async(id) =>{
    const role =getRequest(STOREGE_KEY.ROLE);
    const data =role.filter(item =>item.id !=id);
    
   setRequest(STOREGE_KEY.ROLE, data)
}

export const roleService ={
 getAll,
 create,
 update,
 remove   
}