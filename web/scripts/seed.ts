
import { db } from "../src/lib/db";
import { products } from "../src/lib/schema";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const nikeProducts = [
  {
    name: "Nike Air Max 270",
    description: "The Nike Air Max 270 React generates an artistic structure and features floating geometries.",
    price: 15000, // $150.00
    image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/e6da43c1-8c20-43c1-8c20-66d70344b42f/air-max-270-mens-shoes-KkLcGR.png",
  },
  {
    name: "Nike Air Force 1 '07",
    description: "The radiance lives on in the Nike Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best.",
    price: 11000, // $110.00
    image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae8c1315f/air-force-1-07-mens-shoes-5QFp5Z.png",
  },
  {
    name: "Nike Dunk Low Retro",
    description: "Created for the hardwood but taken to the streets, the '80s b-ball icon returns with perfectly sheened overlays and original university colors.",
    price: 11500, // $115.00
    image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/05307222-7935-4303-91b4-d53cc6df7c3d/dunk-low-retro-mens-shoes-d12345.png",
  },
  {
    name: "Nike Pegasus 40",
    description: "A springy ride for every run, the Peg's familiar, just-for-you feel returns to help you accomplish your goals.",
    price: 13000, // $130.00
    image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/a2963321-c1e1-4560-8456-981880e6c646/pegasus-40-mens-road-running-shoes-MCnWsq.png",
  }
];

async function main() {
  console.log("Seeding started...");
  try {
    // Basic verification that we are connected
    console.log("Connected to DB, inserting products...");
    
    for (const product of nikeProducts) {
      await db.insert(products).values(product);
    }
    
    console.log("Seeding completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
}

main();
