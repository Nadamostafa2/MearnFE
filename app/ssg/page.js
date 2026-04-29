
const Page = async() => {
    async function getData(){
       const res= await fetch(process.env.NEXT_PUBLIC_APIURL ,{
        cache:"force-cache"   
       })
       return res.json()
    }
    const myData=await getData()
    return (
        <div>
            <h1>SSG</h1>
              {myData.map((d)=><h1 key={d.id}>{d.name}</h1>)}
        </div>
    );
}

export default Page;
