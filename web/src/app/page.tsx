
import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import Image from "next/image";

import { type InferSelectModel } from "drizzle-orm";

type Product = InferSelectModel<typeof products>;

// Force dynamic rendering so we always get fresh data (optional, but good for demos)
export const dynamic = 'force-dynamic';

export default async function Home() {
  let allProducts: Product[] = [];
  try {
    allProducts = await db.select().from(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    // In a real app, handle error UI
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans p-8 pb-20 gap-16 sm:p-20">
      <main className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Nike Collection
          </h1>
          <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
            Fresh kicks, straight from the database.
          </p>
        </header>

        {allProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              No products found. Make sure you have seeded the database!
            </p>
            <p className="mt-2 text-sm text-gray-500">
              (Check your .env file and run `npx tsx scripts/seed.ts`)
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {allProducts.map((product) => (
              <div
                key={product.id}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="aspect-square relative w-full overflow-hidden bg-gray-100 group-hover:opacity-90 transition-opacity">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                      ${(product.price / 100).toFixed(2)}
                    </p>
                    <button className="rounded-full bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-800 dark:hover:bg-gray-200">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
