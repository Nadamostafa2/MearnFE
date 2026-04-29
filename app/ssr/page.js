import Btn from "@/components/btn";

const Page = async() => {
    async function getData(){
       const res= await fetch(process.env.NEXT_PUBLIC_APIURL ,{
        cache:"no-store"   
       })
       return res.json()
    }
    const myData=await getData()
    return (
        <div>
            <h1>SSR</h1>
            <Btn></Btn>
              {myData.map((d)=><h1 key={d.id}>{d.name}</h1>)}
        </div>
    );
}

export default Page;
