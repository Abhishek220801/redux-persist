import { Navigate } from "react-router"
import { useProduct } from "../zustand"
import { Button, Card } from "antd"

const ProductDetails = () => {
  const {product} = useProduct((state) => state)

  if(!product)
    return <Navigate to="/products"/>

  return (
    <div className="w-1/3 mx-auto py-16">
      <Card
        cover={<img src={product?.image} title={product.title} className="h-88 object-cover"/>}
      >
        <Card.Meta 
          title={product?.title}
          description={product?.description}
        />
        <Button size="large" type="primary" danger className="w-full! mt-6!">Checkout now</Button>
      </Card>
    </div>
  )
}

export default ProductDetails
