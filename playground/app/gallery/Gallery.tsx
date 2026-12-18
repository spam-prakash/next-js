'use client'
import { Suspense, useEffect, useState } from 'react'
import ProductData from './Data'
import axios from 'axios'
import Card from '../components/Card'
import Loading from '../components/Loading'

interface GalleryProps {
  endpoint: string;
  page: number;
}

const Gallery = ({endpoint,page}:GalleryProps) => {

    const [currentPage, setCurrentPage] = useState(page)
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const url=new URL(endpoint)
    
    useEffect(()=>{
        const fetchData= async ()=>{
            setLoading(true)

            try {
                url.searchParams.set('page',String(page))
                // url.searchParams.set('page',String(page))
                console.log(url)
                const response = await axios.get(url.toString())
                setData(response.data)
            } catch (error) {
                console.log(error)
            }finally{
                setLoading(false)
            }
        }
        fetchData()
    },[currentPage])

    const handlePrev = () =>{
        if(page>1){
            setCurrentPage(page-1)
        }
    }
    
    const handleNext = () =>{
        setCurrentPage(page+1)
    }

  return (
    <main className='flex flex-col justify-between  items-center'>
        <div className='flex flex-row gap-5 p-3 flex-wrap w-full justify-center'>
        
        {loading?(
            <Loading/>
        ) : (
           (data.map((value:any)=>(
            <Card key={value.id} value={value} />
           )))
        )
    }

      </div>
      <div className='flex flex-row gap-5 p-5 items-center'>
        <button 
        disabled={page<=1}
        className='bg-amber-500 py-2 px-4 rounded-2xl active:scale-95 disabled:opacity-50 disabled:hover:cursor-not-allowed'
        onClick={handlePrev}
        >
            Prev
        </button>

        <h1 className="text-lg font-semibold" >Page {page}</h1>

        <button 
        className='bg-amber-500 py-2 px-4 rounded-2xl active:scale-95'
        onClick={handleNext}
        >
            Next
        </button>
      </div>
    
    </main>
  )
}

export default Gallery