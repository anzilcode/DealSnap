"use client";

import { useState } from "react";
import { deleteProduct } from "@/app/actions";
import PriceChart from "./PriceChart";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Trash2,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  Activity,
} from "lucide-react";
import Link from "next/link";

export default function ProductCard({ product }) {
  const [showChart, setShowChart] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Stop tracking this product?")) return;

    setDeleting(true);
    await deleteProduct(product.id);
  };

  return (
    <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-700 hover:border-orange-500/70 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/20 group overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
      
      <CardHeader className="pb-4 relative">
        <div className="flex gap-5">
          {product.image_url && (
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image_url}
                alt={product.name}
                className="relative w-24 h-24 object-cover rounded-xl border-2 border-slate-600 group-hover:border-orange-500/50 transition-colors shadow-lg"
              />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-100 line-clamp-2 mb-3 text-lg leading-tight group-hover:text-white transition-colors">
              {product.name}
            </h3>

            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-orange-300 to-pink-400 bg-clip-text text-transparent">
                {product.currency} {product.current_price}
              </span>
              <Badge className="gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30">
                <Activity className="w-3.5 h-3.5" />
                Live Tracking
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowChart(!showChart)}
            className="gap-2 bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-orange-400 hover:border-orange-500/70 transition-all"
          >
            {showChart ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Price History
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                View Price History
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="sm" 
            asChild 
            className="gap-2 bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-blue-400 hover:border-blue-500/70 transition-all"
          >
            <Link href={product.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4" />
              Open Product
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={deleting}
            className="text-red-400 hover:text-red-300 hover:bg-red-500/20 gap-2 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            {deleting ? "Removing..." : "Stop Tracking"}
          </Button>
        </div>
      </CardContent>

      {showChart && (
        <CardFooter className="pt-0 relative">
          <PriceChart productId={product.id} />
        </CardFooter>
      )}
    </Card>
  );
}