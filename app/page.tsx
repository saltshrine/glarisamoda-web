import StoreClient from "@/components/StoreClient";
import {
  PRODUCTS,
  VOUCHERS,
  TESTIMONIALS,
  INSTAGRAM_POSTS,
  FAQS,
  STORE_INFO,
} from "@/data/glarisamoda";

export default function HomePage() {
  return (
    <StoreClient
      products={PRODUCTS}
      vouchers={VOUCHERS}
      testimonials={TESTIMONIALS}
      instagramPosts={INSTAGRAM_POSTS}
      faqs={FAQS}
      storeInfo={STORE_INFO}
    />
  );
}