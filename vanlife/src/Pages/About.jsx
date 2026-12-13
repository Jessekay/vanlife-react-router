import vanImage from '../assets/image55.png'
import Footer from '../components/Footer'

export default function About() {
  return (
    <main>
      <div className="bg-cover h-[833.21px]"
           style={{backgroundImage: `url(${vanImage})`}}
      >
      </div>

      <div className='flex flex-col items-center justify-center'>
      <h1 className='font-bold text-[60px] w-230'>Don’t squeeze in a sedan when you could relax in a van.</h1>
      <p className='w-230 text-[30px]'>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
      (Hitch costs extra 😉)</p>
      <p className='w-230 text-[30px] mt-5'>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
      </div>

      <div className='flex flex-col p-20 bg-[#FFCC8D] h-90 w-230 ml-118 mt-25 rounded-xl mb-20 font-bold'>
        <p className='text-[40px]'>Your destination is waiting.</p>
        <p className='text-[40px]'>Your van is ready.</p>
        <button className='bg-black text-white w-74 h-19 mt-6 rounded-xl text-[20px]'>Explore our vans</button>
      </div>
      <Footer />
    </main>
  )
}