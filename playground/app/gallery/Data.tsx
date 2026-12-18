import Card from "../components/Card";
import axios from "axios";

const ProductData= async()=>{
  // const [page, setPage] = useState(1)

    const response= await axios.get(`https://picsum.photos/v2/list?page=6&limit=12`)
    // console.log(response.data)
    const data=response.data;

   return(
    <>
    {data.map((value:any)=>(
        <Card key={value.id} value={value} />
    ))}
    </>
   )
}

export default ProductData