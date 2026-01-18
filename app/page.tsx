

export default async function Home() {

const getData = await fetch('https://picsum.photos/v2/list')
   const images = await getData.json()
   console.log(images);
  return (
   <>
   <h1 className="text-center">Hello world</h1>
  <div>
  {images.map((item) => {
    return <div key={item.id}>
      <h1  className="text-white">{item.author}</h1>
      <h1  className="text-white">{item.id}</h1>
    </div>
    
  })}
</div>
</>
  );
}
