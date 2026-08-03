import { useEffect, useState } from "react";
import { getDashboardAnalytics } from "../../../services/analyticsService";

export default function TopProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {

    try {

      const data = await getDashboardAnalytics();

      setProducts(data.top_products || []);

    } catch (err) {

      console.log(err);

    }

  }

  return (

    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Top Products
      </h2>

      {products.length === 0 ? (

        <div className="flex h-72 items-center justify-center text-slate-400">
          No products available
        </div>

      ) : (

        <div className="space-y-4">

          {products.map((product, index) => (

            <div
              key={index}
              className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
            >

              <div>

                <p className="font-semibold text-white">
                  {product.product}
                </p>

                <p className="text-sm text-slate-400">
                  AI Classified
                </p>

              </div>

              <span className="rounded-full bg-orange-500 px-4 py-2 font-bold text-white">
                {product.count}
              </span>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}