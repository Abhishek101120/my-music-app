'use client'

import Link from 'next/link'
import React from 'react'
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

    const items =[
        {
            title:'Understanding Music Theory',
            description:'Deep dive into the fundamentals of music theory and enhance your music skills',
            slug:'understanding-music-theory',
            isFeatured:true
        },
        {
            title:'Understanding Music Theory',
            description:'Deep dive into the fundamentals of music theory and enhance your music skills',
            slug:'understanding-music-theor',
            isFeatured:true
        },
        {
            title:'Understanding Music Theory',
            description:'Deep dive into the fundamentals of music theory and enhance your music skills',
            slug:'understanding-music-theo',
            isFeatured:true
        },
        {
            title:'Understanding Music Theory',
            description:'Deep dive into the fundamentals of music theory and enhance your music skills',
            slug:'understanding-music-the',
            isFeatured:true
        },
        {
            title:'Understanding Music Theory',
            description:'Deep dive into the fundamentals of music theory and enhance your music skills',
            slug:'understanding-music-th',
            isFeatured:true
        }
    ]



  return (
    <div className='p-12 bg-gray-900'>

     <div className='max-w-7xl mx-auto px-4 sm:px-6'>

    <div className='text-center'>
        <h2 className='text-base text-teal-600 font-semibold tracking-wide'>FEATURED WEBINAR</h2>
        <p className='mt-2 text-3xl sm:text-4xl font-extrabold leading-8 tracking-tight text-white'>Enhance your Musical Journey</p>
    </div>

    <div className='mt-10 text-center'>
       <HoverEffect items={items.map(webinar =>(
        {title: webinar.title,
        description: webinar.description,
        link: webinar.slug
        }
       ))} />
    </div>

    <div className='mt-20 text-center'>
        <Link href={'/courses'} className='px-4 py-3 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-500 hover:text-white transition duration-200 '>
        View all Webinars
        </Link>
    </div>

     </div>

    </div>
  )
}

export default UpcomingWebinars