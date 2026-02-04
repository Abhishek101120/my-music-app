import Link from "next/link"
import { Spotlight } from "./ui/Spotlight"
import { Button } from "./ui/moving-border";

function HeroSection() {
  return (
    <div className='h-auto md:h-[50rem] w-full flex flex-col items-center justify-center relative rounded-md overflow-hidden py-10 md:py-0 mx-auto bg-white dark:bg-black [--spotlight-fill:#334] dark:[--spotlight-fill:silver]'>
     
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="var(--spotlight-fill)"
      />

      <div className='relative w-full text-center p-4 z-10'>
        
        <h1 className="mt-40 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-600 to-neutral-900 dark:from-neutral-50 dark:to-neutral-400">
            Master the art of music
        </h1>
        
        <p className="mt-4 font-normal text-base md:text-lg text-neutral-600 dark:text-neutral-300 max-w-lg mx-auto">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi consequatur quos obcaecati vitae debitis iusto consequuntur voluptatem a esse aspernatur architecto veniam odio explicabo perspiciatis, quas sint quidem laborum voluptas! Non optio harum beatae sed officia eos recusandae, quia pariatur reiciendis amet vero ex iste. Magni non repudiandae minus ratione.
        </p>
        
        <div className="mt-4">
            <Link href={"/courses"}>
                <Button
                    borderRadius="1.75rem"
                    className="bg-slate-100 dark:bg-slate-900 text-black dark:text-white border-slate-200 dark:border-slate-800"
                >
                    Explore Courses
                </Button>
            </Link>
        </div>
      </div>

    </div>
  )
}

export default HeroSection