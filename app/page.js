import Image from "next/image";
import DealSnapLogo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { TrendingDown, Sparkles } from "lucide-react";
import { FEATURES } from "@/constants/Hero";
import ProductForm from "@/components/ProductForm";
import AuthButton from "@/components/AuthButton";
import { createClient } from "@/utils/supabase/server";
import { getProducts } from "./actions";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const supabase = await createClient()
  const { data : {user}} = await supabase.auth.getUser()


  const products  = user?await getProducts() : []

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-orange-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-500"></div>
      </div>

      <header className="relative bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <DealSnapLogo />
          </div>
         <AuthButton user={user}/>
        </div>
      </header>

      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30 text-orange-300 px-6 py-2.5 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            Smart Price Tracking, Smarter Savings
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Never Miss a
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Price Drop Again
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Monitor prices from your favorite stores. Get instant notifications when deals drop. 
            Save money on autopilot.
          </p>
          
          <ProductForm user={user}/>
          
          {products .length === 0 && (
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
              {FEATURES.map(({ icon: Icon, title, description }) => {
                return (
                  <div
                    key={title}
                    className="group bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-800/50 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-xl flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-orange-400" />
                    </div>
                    <h3 className="font-semibold text-slate-100 mb-3 text-lg">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>


      {user && products.length > 0 && (
        <section className="relative max-w-7xl mx-auto px-4 pb-24">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-slate-100">
              Your Tracked Products
            </h3>
            <span className="text-sm text-slate-400 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50">
              {products.length} {products.length === 1 ? "product" : "products"} monitored
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 items-start">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}


      {user && products.length === 0 && (
        <section className="relative max-w-2xl mx-auto px-4 pb-24 text-center">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-slate-700/50 p-16">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <TrendingDown className="w-10 h-10 text-orange-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-100 mb-3">
              Start Your Savings Journey
            </h3>
            <p className="text-slate-400 text-lg">
              Paste a product link above to begin tracking prices and never overpay again!
            </p>
          </div>
        </section>
      )}

    </main>
  );
}