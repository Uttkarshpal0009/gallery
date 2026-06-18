import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import Card from './components/Card'
const App = () => {
   const [userData,setUserData] = useState([])
   const [index,setindex] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=1000`)
    setUserData(response.data)
    console.log(response.data)
    console.log(response.data[0])
  }
  useEffect(function() {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-500 text-xs absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
    if(userData.length > 0){
      printUserData = userData.map(function(elem,idx){
        return(
        <div key={idx} >
          <Card elem={elem} />
        </div>
        )
      })
    }
  

  return (
    <div className='bg-black text-white h-screen overflow-auto'>
      <h1 className='fixed font-bold text-6xl text-blue-500 mt-18'></h1>
      <h1 className='text-3xl font-bold flex justify-center mt-2'>Random Images</h1>
      
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center gap-5'>
        <button
        className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mt-4 text-sm cursor-pointer active:scale-95'
         onClick={()=>{
           if(index>1){
          setindex(index-1)
          setUserData([])
         }}}>
          prev
          </button>
          <h4>Page {index}</h4>
        <button className='bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded mt-4 text-sm cursor-pointer active:scale-95' onClick={()=>{
          setindex(index+1)
          setUserData([])
        }}>next</button>
      </div>
    </div>

  )
}

export default App
