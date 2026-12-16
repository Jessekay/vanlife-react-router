import '../server.js';
import { useEffect, useState } from "react"
import { Link } from 'react-router-dom';

export default function Van() {

const [vans, setVan] = useState([]);

  useEffect(() => {
    fetch('/api/vans')
    .then(res => res.json())
    .then(data => setVan(data.vans))
  }, [])

const vanElements = vans.map(van => (
    <div key={van.id}>
      <Link to={`/vans/${van.id}`}>
        <img src={van.imageUrl} className='w-150 aspect-square object-cover rounded-md'/>
        <div className=''>
          <h3>
            {van.name}
          </h3>
          <p>${van.price}<span>/day</span></p>
        </div>
        <i className='selected'>{van.type}</i>
      </Link>
    </div>
))

  return (
    <div className='pb-16'>
      <h1 className='font-bold text-6xl ml-110'>Explore our van options</h1>
      <div className='flex gap-5 ml-105 mt-5 p-4 text-2xl'>
        <Link className='bg-[#FFEAD0] p-4 rounded-xl w-40 flex justify-center'>Simple</Link>
        <Link className='bg-[#FFEAD0] p-4 rounded-xl w-40 flex justify-center'>Luxury</Link>
        <Link className='bg-[#FFEAD0] p-4 rounded-xl w-40 flex justify-center'>Rugged</Link>
        <div className='ml-[1000px] text-2xl mt-5'>
          <Link className='underline'>Clear Filters</Link>
        </div>
      </div>
      <div className='grid grid-cols-2 justify-center items-center mt-26 ml-110 gap-6'>
        {vanElements}
      </div>
    </div>
  )
}