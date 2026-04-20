import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronRight, Filter, X, Video, Play, CheckCircle2, Eye, Star, Shield, Users, TrendingUp } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts, mockCategories } from '../mockData';
import { Button } from '../components/ui/button';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState(mockProducts);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let filtered = [...mockProducts];

    // Search filter
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter from URL
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      filtered = filtered.filter(product => product.category === categoryParam);
    }

    // Category filter from checkboxes
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(product => selectedCategories.includes(product.category));
    }

    // Price filter
    filtered = filtered.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setProducts(filtered);
  }, [searchParams, selectedCategories, priceRange, sortBy]);

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 40%, #f1f5f9 100%)'
    }}>
      {/* Premium Background Elements */}
      {/* Top-left blue glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] opacity-100 pointer-events-none z-0" style={{
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)',
        filter: 'blur(80px)'
      }}></div>
      
      {/* Right side green trust glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] opacity-100 pointer-events-none z-0" style={{
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, transparent 70%)',
        filter: 'blur(80px)'
      }}></div>
      
      {/* Bottom purple depth glow */}
      <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] opacity-100 pointer-events-none z-0" style={{
        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
        filter: 'blur(80px)'
      }}></div>
      
      {/* Subtle dot grid overlay */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.04) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.5
      }}></div>
      
      {/* Noise texture overlay for premium feel */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.02\'/%3E%3C/svg%3E")',
        opacity: 0.02
      }}></div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-50/30 via-white/50 to-indigo-50/30 border-b overflow-hidden z-10">
        {/* Radial Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-trivio-indigo/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-trivio-emerald/5 rounded-full blur-3xl"></div>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #1e40af 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-block bg-trivio-emerald/10 border border-trivio-emerald/30 px-4 py-2 rounded-full mb-2">
                <span className="text-trivio-emerald font-semibold text-sm">Trust Starts Here™</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold text-trivio-black leading-tight">
                See Real Reviews<br />
                <span className="text-trivio-indigo">Before You Buy</span>
              </h1>
              
              <p className="text-xl text-trivio-slate leading-relaxed max-w-xl mx-auto lg:mx-0">
                Watch verified video reviews from real customers.<br />
                <span className="font-semibold text-trivio-black">No fake ratings. No paid opinions.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Button 
                  size="lg" 
                  className="text-base bg-trivio-indigo hover:bg-trivio-indigo-dark hover:scale-105 hover:shadow-xl shadow-lg shadow-trivio-indigo/30 px-8 transition-all duration-300"
                  onClick={() => document.querySelector('.products-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Video className="w-5 h-5 mr-2" />
                  Explore Reviews
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-base border-2 border-trivio-indigo text-trivio-indigo hover:bg-trivio-indigo hover:text-white hover:scale-105 hover:shadow-lg px-8 transition-all duration-300"
                  onClick={() => document.querySelector('.why-trivio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  How It Works
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </div>
              
              {/* Trust Stats */}
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-8">
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-trivio-black">1,284+</div>
                  <div className="text-sm text-trivio-slate">Video Reviews</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-trivio-black">100%</div>
                  <div className="text-sm text-trivio-slate">Verified Users</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-trivio-black">4.8★</div>
                  <div className="text-sm text-trivio-slate">Trust Score</div>
                </div>
              </div>
            </div>
            
            {/* Right Visual */}
            <div className="relative">
              <div className="relative rounded-2xl shadow-2xl p-6 border border-gray-100/50 hover:shadow-3xl transition-shadow duration-300" style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.85) 100%)',
                backdropFilter: 'blur(10px)'
              }}>
                {/* Mock Product with Video Overlay */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50 group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
                    alt="Product with video review"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Video Play Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-6 shadow-2xl group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                      <Play className="w-12 h-12 text-trivio-indigo fill-trivio-indigo" />
                    </div>
                  </div>
                  {/* Real Customer Video Label */}
                  <div className="absolute top-4 left-4 bg-trivio-indigo/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center shadow-lg">
                    <Video className="w-3 h-3 mr-1" />
                    Real Customer Video
                  </div>
                  {/* Verified Badge */}
                  <div className="absolute top-4 right-4 bg-trivio-emerald text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center shadow-lg">
                    <CheckCircle2 className="w-4 h-4 mr-1" />
                    Verified Review
                  </div>
                  {/* Views Count & Duration */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      1.2K views
                    </div>
                    <div className="bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                      1:15
                    </div>
                  </div>
                </div>
                {/* Product Info */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg text-trivio-black">Premium Wireless Headphones</h3>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 font-semibold">4.5</span>
                    </div>
                  </div>
                  <p className="text-trivio-slate text-sm">Watch real customer experiences</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Trivio Section */}
      <div className="why-trivio relative z-10 py-20" style={{
        background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.7) 0%, rgba(248, 250, 252, 0.5) 100%)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-trivio-black mb-4">Why Trivio?</h2>
            <p className="text-xl text-trivio-slate max-w-2xl mx-auto">
              We're not just another marketplace. We're building trust, one video at a time.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Pillar 1 */}
            <div className="group rounded-2xl p-8 border border-gray-100/50 hover:shadow-xl hover:border-trivio-indigo/20 transition-all duration-300 hover:-translate-y-2" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.7) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="bg-trivio-indigo/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trivio-indigo group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <Video className="w-8 h-8 text-trivio-indigo group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-trivio-black mb-3">Verified Video Reviews</h3>
              <p className="text-trivio-slate leading-relaxed">
                Only real users can upload reviews. Every video is linked to an actual purchase.
              </p>
            </div>
            
            {/* Pillar 2 */}
            <div className="group rounded-2xl p-8 border border-gray-100/50 hover:shadow-xl hover:border-trivio-emerald/20 transition-all duration-300 hover:-translate-y-2" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.7) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="bg-trivio-emerald/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-trivio-emerald group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <Shield className="w-8 h-8 text-trivio-emerald group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-trivio-black mb-3">No Fake Ratings</h3>
              <p className="text-trivio-slate leading-relaxed">
                Zero tolerance for bots or paid reviews. Authentic opinions only.
              </p>
            </div>
            
            {/* Pillar 3 */}
            <div className="group rounded-2xl p-8 border border-gray-100/50 hover:shadow-xl hover:border-blue-500/20 transition-all duration-300 hover:-translate-y-2" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.7) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="bg-blue-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <Users className="w-8 h-8 text-blue-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-trivio-black mb-3">Real Buyer Proof</h3>
              <p className="text-trivio-slate leading-relaxed">
                Every review is backed by verified purchase data. Trust what you see.
              </p>
            </div>
            
            {/* Pillar 4 */}
            <div className="group rounded-2xl p-8 border border-gray-100/50 hover:shadow-xl hover:border-purple-500/20 transition-all duration-300 hover:-translate-y-2" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.7) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="bg-purple-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <TrendingUp className="w-8 h-8 text-purple-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-trivio-black mb-3">Transparent Experience</h3>
              <p className="text-trivio-slate leading-relaxed">
                Honest opinions, not manipulated scores. See the full picture before buying.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Watch Real Reviews Section - IMMERSIVE VIDEO FEED */}
      <div className="relative z-10 py-16 sm:py-24" style={{
        background: 'linear-gradient(to bottom, rgba(249, 250, 251, 0.8) 0%, rgba(255, 255, 255, 0.6) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block bg-trivio-indigo/10 border border-trivio-indigo/30 px-4 py-2 rounded-full mb-4">
              <span className="text-trivio-indigo font-bold text-sm uppercase tracking-wide flex items-center">
                <Play className="w-4 h-4 mr-2 fill-trivio-indigo" />
                Video First Platform
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-trivio-black mb-4">
              Watch Real Reviews from Real Buyers
            </h2>
            <p className="text-lg sm:text-xl text-trivio-slate max-w-2xl mx-auto font-medium">
              See products in action. No fake ratings. Only real experiences.
            </p>
          </div>
          
          {/* Video Feed Grid - Larger, more immersive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-8">
            {/* Featured Video Card 1 - LARGER */}
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-3xl transition-all duration-300 cursor-pointer hover:-translate-y-2">
              <div className="relative aspect-video bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                  alt="Video review thumbnail"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Large Play Button Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all flex items-center justify-center">
                  <div className="bg-white rounded-full p-6 sm:p-8 shadow-2xl group-hover:scale-110 group-hover:bg-trivio-indigo transition-all duration-300">
                    <Play className="w-12 h-12 sm:w-16 sm:h-16 text-trivio-indigo group-hover:text-white fill-current transition-colors" />
                  </div>
                </div>
                {/* Video Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <div className="flex items-center justify-between text-white mb-2">
                    <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-semibold">12.4K views</span>
                    </div>
                    <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold">
                      2:15
                    </div>
                  </div>
                </div>
                {/* Verified Badge */}
                <div className="absolute top-4 left-4 bg-trivio-emerald text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center shadow-lg">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Verified Purchase
                </div>
              </div>
              {/* Review Info */}
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg">
                    AK
                  </div>
                  <div>
                    <p className="font-bold text-base sm:text-lg text-trivio-black">Amit Kumar</p>
                    <p className="text-xs sm:text-sm text-trivio-emerald font-semibold flex items-center">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Verified Buyer
                    </p>
                  </div>
                </div>
                <h4 className="font-bold text-sm sm:text-base text-gray-900 line-clamp-2">
                  Premium Wireless Headphones - Complete Review & Unboxing
                </h4>
                <p className="text-sm text-gray-600 line-clamp-3">
                  "Best sound quality I've experienced in this price range. Active noise cancellation works perfectly. Battery lasts the entire day. Highly recommend!"
                </p>
                <div className="flex items-center space-x-4 pt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold">1.2K</span>
                    <span>likes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold">89</span>
                    <span>comments</span>
                  </div>
                  <div className="text-trivio-slate">2 days ago</div>
                </div>
              </div>
            </div>

            {/* Featured Video Card 2 */}
            <div className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-3xl transition-all duration-300 cursor-pointer hover:-translate-y-2">
              <div className="relative aspect-video bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
                  alt="Video review thumbnail"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-all flex items-center justify-center">
                  <div className="bg-white rounded-full p-6 sm:p-8 shadow-2xl group-hover:scale-110 group-hover:bg-trivio-indigo transition-all duration-300">
                    <Play className="w-12 h-12 sm:w-16 sm:h-16 text-trivio-indigo group-hover:text-white fill-current transition-colors" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <div className="flex items-center justify-between text-white mb-2">
                    <div className="flex items-center space-x-2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-semibold">8.9K views</span>
                    </div>
                    <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold">
                      1:45
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-trivio-emerald text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center shadow-lg">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Verified Purchase
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-pink-400 to-rose-600 rounded-full flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg">
                    PS
                  </div>
                  <div>
                    <p className="font-bold text-base sm:text-lg text-trivio-black">Priya Sharma</p>
                    <p className="text-xs sm:text-sm text-trivio-emerald font-semibold flex items-center">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Verified Buyer
                    </p>
                  </div>
                </div>
                <h4 className="font-bold text-sm sm:text-base text-gray-900 line-clamp-2">
                  Ultra Running Shoes - 30 Day Wear Test & Honest Review
                </h4>
                <p className="text-sm text-gray-600 line-clamp-3">
                  "Perfect fit and amazing comfort! I've run 150km in these and they still feel brand new. The cushioning is exceptional and the grip is fantastic even on wet surfaces."
                </p>
                <div className="flex items-center space-x-4 pt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold">890</span>
                    <span>likes</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="font-semibold">67</span>
                    <span>comments</span>
                  </div>
                  <div className="text-trivio-slate">5 days ago</div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Video Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-10">
            {/* Smaller Video Cards */}
            {[
              { img: "photo-1523275335684-37898b6baf30", name: "RG", fullName: "Rahul Gupta", views: "15.2K", duration: "3:20", title: "Smart Watch Pro - All Features Tested" },
              { img: "photo-1606107557195-0e29a4b5b4aa", name: "NS", fullName: "Neha Singh", views: "9.7K", duration: "2:50", title: "Designer Sneakers Unboxing" },
              { img: "photo-1572635196237-14b3f281503f", name: "VK", fullName: "Vikram Kumar", views: "11.3K", duration: "2:10", title: "Gaming Mouse Real Performance" },
              { img: "photo-1611078489935-0cb964de46d6", name: "MJ", fullName: "Meera Joshi", views: "7.8K", duration: "1:55", title: "Yoga Mat Premium Quality Check" }
            ].map((video, idx) => (
              <div key={idx} className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1">
                <div className="relative aspect-video bg-gray-100">
                  <img 
                    src={`https://images.unsplash.com/${video.img}?w=400&q=80`}
                    alt="Video thumbnail"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 sm:p-4 shadow-xl group-hover:scale-110 transition-transform duration-200">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-trivio-indigo fill-trivio-indigo" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 rounded text-xs font-bold">
                    {video.duration}
                  </div>
                  <div className="absolute top-2 left-2 bg-trivio-emerald text-white px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center">
                    <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" />
                    Verified
                  </div>
                  <div className="absolute bottom-2 left-2 flex items-center space-x-1 bg-black/70 backdrop-blur-sm text-white px-2 py-0.5 rounded text-xs">
                    <Eye className="w-3 h-3" />
                    <span className="font-semibold text-[10px]">{video.views}</span>
                  </div>
                </div>
                <div className="p-3 space-y-2">
                  <h5 className="font-bold text-xs text-gray-900 line-clamp-2 leading-tight">{video.title}</h5>
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-[10px]">
                      {video.name}
                    </div>
                    <p className="text-[10px] text-trivio-slate font-semibold">{video.fullName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Button - More Prominent */}
          <div className="text-center">
            <Button size="lg" className="bg-gradient-to-r from-trivio-indigo to-indigo-600 hover:from-trivio-indigo-dark hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-base sm:text-lg px-8 sm:px-12 h-14">
              <Play className="w-5 h-5 mr-2 fill-white" />
              Watch All {mockProducts.filter(p => p.video_reviews_count > 0).length * 12}+ Video Reviews
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="products-section relative z-10 py-12" style={{
        background: 'linear-gradient(to bottom, rgba(248, 250, 252, 0.5) 0%, rgba(255, 255, 255, 0.7) 50%, rgba(241, 245, 249, 0.5) 100%)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="rounded-xl p-6 shadow-md border border-gray-100/50 space-y-6 sticky top-20" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.85) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>

              {/* Categories */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Categories</h3>
                {mockCategories.map(category => (
                  <div key={category.id} className="flex items-center space-x-2 hover:bg-gray-50 p-1 rounded transition-colors">
                    <Checkbox
                      id={`category-${category.id}`}
                      checked={selectedCategories.includes(category.name)}
                      onCheckedChange={() => toggleCategory(category.name)}
                      className="border-gray-300 data-[state=checked]:bg-trivio-indigo"
                    />
                    <Label
                      htmlFor={`category-${category.id}`}
                      className="text-sm text-gray-700 cursor-pointer font-medium"
                    >
                      {category.name} <span className="text-gray-400">({category.count})</span>
                    </Label>
                  </div>
                ))}
              </div>

              {/* Price Range */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">Price Range</h3>
                <div className="px-2">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={500}
                    step={10}
                    className="my-4"
                  />
                  <div className="flex justify-between text-sm font-semibold text-gray-700">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              {(selectedCategories.length > 0 || priceRange[0] > 0 || priceRange[1] < 500) && (
                <Button
                  variant="outline"
                  className="w-full border-trivio-indigo text-trivio-indigo hover:bg-trivio-indigo hover:text-white transition-all"
                  onClick={() => {
                    setSelectedCategories([]);
                    setPriceRange([0, 500]);
                  }}
                >
                  Reset Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Products Section */}
          <div className="flex-1">
            {/* Header with Sort */}
            <div className="rounded-xl shadow-md border border-gray-100/50 p-6 mb-8" style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%)',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-trivio-black">
                    {products.length} Products with Verified Reviews
                  </h2>
                  {searchParams.get('search') && (
                    <p className="text-sm text-trivio-slate mt-1">
                      Search results for "<span className="font-semibold text-trivio-black">{searchParams.get('search')}</span>"
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full lg:w-auto">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    className="lg:hidden flex-1 sm:flex-none hover:bg-trivio-indigo hover:text-white hover:border-trivio-indigo transition-all"
                    onClick={() => setShowFilters(true)}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>

                  {/* Sort Dropdown */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full lg:w-[200px] border-gray-200 hover:border-trivio-indigo transition-colors">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="most-trusted">Most Trusted</SelectItem>
                      <SelectItem value="highest-rated">Highest Rated</SelectItem>
                      <SelectItem value="most-reviewed">Most Reviewed</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Verified Reviews Filter Toggle */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
                <Checkbox 
                  id="verified-only" 
                  checked={selectedCategories.length === 0}
                  className="border-trivio-indigo data-[state=checked]:bg-trivio-indigo"
                />
                <Label 
                  htmlFor="verified-only" 
                  className="text-sm font-semibold text-trivio-black cursor-pointer flex items-center hover:text-trivio-indigo transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2 text-trivio-emerald" />
                  Show Only Products with Verified Video Reviews
                </Label>
              </div>
            </div>

            {/* Products Grid - RESPONSIVE */}
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg shadow-sm">
                <p className="text-gray-500 text-lg">No products found</p>
                <Button
                  variant="link"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategories([]);
                    setPriceRange([0, 500]);
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Categories</h3>
                {mockCategories.map(category => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`mobile-category-${category.id}`}
                      checked={selectedCategories.includes(category.name)}
                      onCheckedChange={() => toggleCategory(category.name)}
                    />
                    <Label
                      htmlFor={`mobile-category-${category.id}`}
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      {category.name} ({category.count})
                    </Label>
                  </div>
                ))}
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Price Range</h3>
                <div className="px-2">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={500}
                    step={10}
                    className="my-4"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button className="w-full" onClick={() => setShowFilters(false)}>
                  Apply Filters
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedCategories([]);
                    setPriceRange([0, 500]);
                    setShowFilters(false);
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
);
};

export default Home;