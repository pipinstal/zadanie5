"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  inStock: boolean;
}

interface Props {
  products: Product[];
}

export default function ProductList({ products }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id}>
          <CardHeader>
            <CardTitle>{product.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{product.description}</p>
            <p className="font-semibold mt-2">{product.price} ₽</p>
            <p className="mt-2">
              {product.inStock ? "В наличии" : "Нет в наличии"}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}