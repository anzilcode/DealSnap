"use client";
import React, { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2, Sparkles } from "lucide-react";
import AuthModal from "./AuthModal";
import {addProduct} from '../app/actions'
import {toast} from 'sonner'

const ProductForm = ({ user }) => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  async function handleSubmit(e){
    e.preventDefault()

    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("url", url);

    const result = await addProduct(formData);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(result.message || "Product tracked successfully!");
      setUrl("");
    }

    setLoading(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
          <div className="relative flex flex-col sm:flex-row gap-3 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-2">
            <Input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste any product link from Amazon, Flipkart, or other stores..."
              className="h-14 text-base bg-slate-800/50 border-slate-700/50 text-slate-100 placeholder:text-slate-500 focus-visible:ring-orange-500/50 rounded-xl"
              required
              disabled={loading}
            />
            <Button 
              className="h-14 px-8 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Tracking...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Start Tracking
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
      <AuthModal
        onClose={() => setShowAuthModal(false)}
        isOpen={showAuthModal}
      />
    </>
  );
};

export default ProductForm;