import React, { useEffect, useState } from 'react'
import axios from 'axios'
 

const App = () => {

  const [pics,setPics] = useState([])
  const [page,setPage] = useState(3)


  const prev = () => {

    if (page <= 1){
      return
    }

    setPage(page-1)
  }

  const next = () => {

    if (page >= 10){
      return
    }

    setPage(page+1)
  }


  const changePage = (num) => {

    setPage(num)

  }

  const getPics = async () => {
    
    const {data} = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=72`)
    setPics(data)
    
    console.log(data)

  }


    useEffect(function(){
      getPics()
    },[page])
  



  return (
    <div className='container'>


      <div className="pics">
      {
        pics.map(function (pic,idx){
          
          return (

            <a href={pic.url} target="_blank" key = {idx}>

            <div className="pic" >

              <img src={pic.download_url} loading='lazy' alt="" />
            
            </div>
            </a>
          )
  })
      }

      </div>


      <div className="pages">
        <button className='page' onClick={prev}>Previous</button>
        <button className='page' onClick = {() => {changePage(1)}}>1</button>
        <button className='page' onClick = {() => {changePage(2)}}>2</button>
        <button className='page' onClick = {() => {changePage(3)}}>3</button>
        <button className='page' onClick = {() => {changePage(4)}}>4</button>
        <button className='page' onClick = {() => {changePage(5)}}>5</button>
        <button className='page' onClick = {() => {changePage(6)}}>6</button>
        <button className='page' onClick = {() => {changePage(7)}}>7</button>
        <button className='page' onClick = {() => {changePage(8)}}>8</button>
        <button className='page' onClick = {() => {changePage(9)}}>9</button>
        <button className='page' onClick = {() => {changePage(10)}}>10</button>
        <button className='page' onClick={next}>Next</button>
      </div>
      
    </div>
  )
}

export default App
