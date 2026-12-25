import Link from "next/link";
import Image from "next/image";
import { Card,CardContent,CardHeader } from "./ui/card";
import ProductPrice from "./product-price";
import { Product } from "@/types";
import Rating from "@/components/shared/product/rating";

const ProductCard = ({product}: {product: Product}) => {
    return (
<Card className="w-full max-w-sm">
<CardHeader className="p-0 items-center">
    <Link href={`/product/${product.slug}`} className="" >
<Image src={product.images[0]} alt={product.name} width={300} height={300} priority= {true} className="w-full h-auto object-cover" />
    </Link>
</CardHeader>
<CardContent className="p-4 grid gap-4">
    <div className="text-xs">{product.brand}</div>
    <Link href={`/product/${product.slug}`} >
        <h2 className="text-sm font-medium">{product.name}</h2>
        
    </Link>
    <div className="flex-btw gap-4">
        <Rating value={Number(product.rating)} />
        {product.stock > 0 ? (
           <ProductPrice value={Number(product.price)}/>
        ) : (<p className="text-destructive">Out of Stock</p>)}
    </div>
</CardContent>
</Card>

      );
}
 
export default ProductCard;