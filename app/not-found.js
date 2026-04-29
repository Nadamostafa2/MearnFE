"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const NotFound = () => {
    const router=useRouter()
    // console.log(x);
    return (
        <div>
            <h1>Not found</h1>
            <button className='btn btn-success' onClick={()=>{
                router.push("/")
            }}>go to home</button>
        </div>
    );
}

export default NotFound;
