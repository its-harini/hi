import { useEffect, useState } from "react";

function App(){

  const [users,setUsers] = useState([]);


  useEffect(()=>{

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>response.json())
    .then(data=>{
      setUsers(data);
    })

  },[])


  return(
    <>

    <h1>User List</h1>

    {
      users.map((user)=>(

        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <h1>Mark</h1>
        </div>

      ))
    }

    </>
  )

}

export default App;