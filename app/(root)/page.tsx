// export  const metadata ={
//   title: 'Home'
// }

// const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
// import sampleData from "./db/sample-data";


import ProductList from "@/components/ui/shared/product/product-list";
import {
  getFeaturedProducts,
  getLatestProducts,
} from "@/lib/Actions/product.action";
import ProductCarousel from "@/components/shared/product/product-carousel";
import ViewAllProductsButton from "@/components/view-all-products-button";
import IconBoxes from "@/components/icon-boxes";
import DealCountdown from "@/components/deal-countdown";
const homePage =  async () => {
  const latestProducts =  await getLatestProducts();
  const featuredProducts = await getFeaturedProducts();
  return  <>  
  {featuredProducts.length > 0 && (
    <ProductCarousel data={featuredProducts} />
  )}
  <ProductList data={latestProducts} title="Newest Arrivals" />
  <ViewAllProductsButton />
  <DealCountdown />
  <IconBoxes />
    
  </> ;
}
 
export default homePage;