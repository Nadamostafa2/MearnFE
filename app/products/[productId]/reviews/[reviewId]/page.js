"use client"
import Pets from '@/components/Pets';
// import Pets from "../../../../../components/Pets"
import { useParams } from 'next/navigation';
import {Typography} from "@mui/material"
import React from 'react';

const Page = () => {
    const {productId , reviewId}=useParams()
    // console.log(x);
    return (
        <div>
            <Pets></Pets>
            <Typography variant="h1">hello</Typography>
            <h1>Review Details is {reviewId} , product Num is {productId}</h1>
        </div>
    );
}

export default Page;
