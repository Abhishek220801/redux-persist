import { CarryOutOutlined } from "@ant-design/icons";
import { Button, Card, Skeleton } from "antd";
import axios from "axios";
import { Link, useNavigate } from "react-router";
import useSWR from "swr"
import { useProduct } from "../zustand";

const Fetcher = async (url: string) => {
    try {
        const {data} = await axios.get(url);
        return data;
    } catch (err) {
        if(err instanceof Error){
            throw new Error(err.message);
        }
    }
}

const Products = () => {
    const navigate = useNavigate();
    const {setProduct, removeProduct} = useProduct((state) => state)

    const {data: products, error, isLoading} = useSWR("https://fakestoreapi.com/products", Fetcher);

    const buyNow = (item: any) => {
        setProduct(item);
        navigate(`product/${item.title.split(" ").join("-")}`)
    }

    if(isLoading) 
        return <Skeleton active />

    if(error)
        return <h1>{error.message}</h1>

  return (
    <div className="grid grid-cols-4 gap-12 w-3/4 mx-auto py-16">
        {
            products && products.map((item: any, idx: number) => (
                <Card 
                    key={idx}
                    cover={<img src={item.image} alt="item-picture" title={item.title} className="h-32 object-cover"/>}
                    actions={[
                        <div>
                            <Button key='add-to-cart' type="primary" icon={<CarryOutOutlined/>}>Add to Cart</Button>
                            <Link to={`/product/${item.title.split(" ").join("-")}`}>
                                <Button key='buy-now' type="primary" danger onClick={() => buyNow(item)}>Buy Now</Button>
                            </Link>
                        </div>
                    ]}
                >
                    <Card.Meta
                        title={item.title}
                        description={'₹'+item.price}
                    />
                </Card>
            ))
        }
    </div>
  )
}

export default Products
