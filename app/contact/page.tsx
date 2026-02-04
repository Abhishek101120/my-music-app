import React from 'react'
import { BackgroundBeams } from "../Component/ui/background-beams";

function page() {
  return (
    <div className='min-h-screen pt-46 py-12 bg-neutral-200 dark:bg-neutral-900 relative'> 
    
        <div className="relative z-10">
          
            <h2 className='text-2xl md:text-5xl text-center font-sans font-bold text-neutral-900 dark:text-white mb-8'>
                Contact Us
            </h2>
            <p className='text-center max-w-2xl mx-auto px-4 sm:pd-6 lg:pd-8 text-neutral-600 dark:text-neutral-300'>
                We are here to help! <br /> Reach out to let us know how we can assist you in your music journey
            </p>

            <div className='flex flex-col items-center gap-8 mt-20'>
                <input 
                    type="email" 
                    placeholder='Enter your email' 
                    className='border border-neutral-400 rounded-[5px] px-4 py-3 w-[90%] max-w-xl bg-white dark:bg-neutral-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500' 
                />

                <textarea 
                    rows={4} 
                    placeholder='Your message' 
                    className='border border-neutral-400 rounded-[5px] px-4 py-3 w-[90%] max-w-xl bg-white dark:bg-neutral-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500'
                ></textarea>

                <input 
                    type="button" 
                    className='border border-neutral-400 rounded-[5px] px-4 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold cursor-pointer transition duration-200' 
                    value="Send Message" 
                />
            </div>
            
        </div>

       <BackgroundBeams/>
    </div>
  )
}

export default page