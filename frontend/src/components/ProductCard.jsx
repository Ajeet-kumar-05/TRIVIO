import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Play, CheckCircle2, Eye, Video } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import { toast } from '../hooks/use-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const discount = product.originalPrice ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  
  // Calculate trust score based on rating (convert to percentage)
  const trustScore = Math.round((product.rating / 5) * 100);
  const hasVideoReview = product.video_reviews_count > 0;
  
  // Convert USD to INR (approximate conversion rate)
  const priceINR = Math.round(product.price * 83);
  const originalPriceINR = product.originalPrice ? Math.round(product.originalPrice * 83) : null;
  
  // Format Indian number system
  const formatINR = (num) => {
    return num.toLocaleString('en-IN');
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-trivio-indigo/40 hover:-translate-y-[6px]">
        {/* Image Container with PROMINENT Video Overlay */}
        <div className="relative overflow-hidden aspect-square bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* DOMINANT Play Icon - Always Visible */}
          {hasVideoReview && (
            <>
              {/* Large Static Play Icon */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                <div className="bg-white/95 backdrop-blur-sm rounded-full p-5 sm:p-6 shadow-2xl group-hover:scale-125 transition-transform duration-200">
                  <Play className="w-10 h-10 sm:w-12 sm:h-12 text-trivio-indigo fill-trivio-indigo" />
                </div>
                <div className="mt-3 bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold">
                  Watch to Learn More
                </div>
              </div>
              
              {/* Hover Overlay with CTA */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-6 px-4 z-20">
                <Button className="w-full bg-white text-trivio-indigo hover:bg-trivio-indigo hover:text-white shadow-2xl text-base sm:text-lg font-bold h-12 sm:h-14" size="lg">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Real Review Now
                </Button>
              </div>
            </>
          )}
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-2 sm:px-3 py-1 rounded-lg text-xs font-bold shadow-lg z-10">
              -{discount}%
            </div>
          )}

          {/* Verified Badge */}
          {hasVideoReview && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-trivio-emerald to-trivio-emerald/90 text-white px-2 sm:px-3 py-1.5 rounded-full text-xs font-bold flex items-center shadow-lg z-10">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Verified
            </div>
          )}

          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
              <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Out of Stock
              </div>
            </div>
          )}

          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Out of Stock
              </div>
            </div>
          )}

          {/* Quick Add Button - Hidden on Hover when Video Available */}
          {!hasVideoReview && (
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Quick Add
              </Button>
            </div>
          )}
        </div>

        {/* Product Info - TRUST FIRST */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Brand - Small and Secondary */}
          <p className="text-[10px] sm:text-xs text-trivio-slate/70 uppercase tracking-wide font-medium">{product.brand}</p>
          
          {/* TRUST SCORE - MOST PROMINENT */}
          {hasVideoReview && (
            <div className="bg-gradient-to-r from-trivio-indigo via-trivio-indigo to-indigo-600 px-4 py-3 rounded-xl shadow-lg -mx-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="bg-white/20 backdrop-blur-sm p-1.5 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white/90 text-[10px] sm:text-xs font-medium uppercase tracking-wide">Trust Score</div>
                    <div className="text-white text-xl sm:text-2xl font-black leading-tight">{trustScore}%</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white/90 text-[10px] sm:text-xs">Verified</div>
                  <div className="text-white text-sm sm:text-base font-bold">{product.rating}★</div>
                </div>
              </div>
            </div>
          )}
          
          {/* Product Name */}
          <h3 className="font-bold text-sm sm:text-base text-gray-900 line-clamp-2 group-hover:text-trivio-indigo transition-colors leading-snug min-h-[2.5rem] pt-1">
            {product.name}
          </h3>

          {/* Verified Reviews Count - PROMINENT */}
          {hasVideoReview && (
            <div className="flex items-center justify-between bg-trivio-indigo/5 px-3 py-2 rounded-lg border border-trivio-indigo/10">
              <div className="flex items-center space-x-2 text-trivio-indigo">
                <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm font-bold">{product.reviews.toLocaleString('en-IN')} video reviews</span>
              </div>
              <Eye className="w-4 h-4 text-trivio-slate/50" />
            </div>
          )}
          
          {/* Rating - Secondary */}
          {!hasVideoReview && (
            <div className="flex items-center space-x-1 pt-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
              <span className="text-xs text-gray-500">({product.reviews})</span>
            </div>
          )}

          {/* Price - DE-EMPHASIZED at bottom */}
          <div className="pt-3 border-t border-gray-100/50 space-y-1">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg sm:text-xl font-bold text-gray-700">₹{formatINR(priceINR)}</span>
              {originalPriceINR && (
                <span className="text-xs sm:text-sm text-gray-400 line-through">
                  ₹{formatINR(originalPriceINR)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-gray-400">incl. GST</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;