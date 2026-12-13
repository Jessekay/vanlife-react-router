import heroBg from '../assets/image54.png'

export default function Home() {
  return (
    <main>
      <div className="flex flex-col h-220 bg-cover bg-center items-center justify-center"
           style={{backgroundImage: `url(${heroBg})`}}
      >
        <h1 className="font-bold text-[120px] text-white w-400">You got the travel plans, we got the travel vans.</h1>
        <p className='text-white text-[55px] w-400 mt-10'>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
        <button className='bg-[#FF8C38] text-orange text-white text-2xl h-15 rounded-xl w-400 mt-25'>Find your van</button>
      </div>
      <footer className='h-40 flex items-center justify-center text-2xl bg-[#252525] text-[#AAAAAA]'>&copy;2026 #VANLIFE</footer>
    </main>

    
  )
}