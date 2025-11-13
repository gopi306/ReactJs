import React, { useEffect, useState } from 'react'

const DataFeatcher = () => {
  const [ data, setData] = useState(null);

  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users/')
    .then(res => res.json())
    .then(result=>setData(result))
    .catch(error => console.error("error", error)
  
    )
  },[]);
  return (
    <div>

    {data ? (
      <ul>
       { data.map((item) =>( <li key={item.id}>{item.username} </li>))}
      </ul>
    )
    :( <p>
      Loading...
    </p>)
    }

    </div>
  )
}

export default DataFeatcher;