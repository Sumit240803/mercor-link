import React, { useEffect, useState } from 'react'

const Search = () => {
    const [query, setQuery] = useState("");
    const [ results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(()=>{
        const delay = setTimeout(()=>{
            if(query.trim() !== ""){
                setLoading(true)
                fetch(`https://dummyjson.com/products/search?q=${query}`).then((res)=> res.json()).then((data)=>{ setResults(data.products); setLoading(false)}).catch((err)=>{console.log("Error : ", err); setLoading(false)});
                
            }
        },500);
        return ()=> clearTimeout(delay);
    },[query]);
  return (
    <div>
        <input
        type='text'
        placeholder='Enter Query'
        value={query}
        onChange={(e)=> setQuery(e.target.value)}/>
        {loading && <p>Loading.....</p>}
        {!loading && results.length > 0 && (
            <ul>
               {results.map((item)=>(
                <li key={item.id}>{item.title}</li>
               ))}
            </ul>
        )}

           
    </div>
  )
}

export default Search;