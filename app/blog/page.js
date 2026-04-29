import Image from 'next/image';
import React from 'react';

const Page = () => {
     console.log(process.env.NEXT_PUBLIC_X ,process.env.DB_KEY);
    return (
        <div>
            <h1>bloog</h1>
            {/* <img src= "1.jpg"></img> */}
            {/* <Image src={"/1.jpg"} alt='image' width={500} height={300}></Image> */}
            <Image src={"https://plus.unsplash.com/premium_photo-1777272105744-e45689ea0358?q=80&w=892&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt='image' width={500} height={300}></Image>
            
        </div>
    );
}

export default Page;
