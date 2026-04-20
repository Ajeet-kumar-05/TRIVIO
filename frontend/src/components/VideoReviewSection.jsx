import React, { useState, useEffect, useCallback } from 'react';
import { Video, Play, Eye, ThumbsUp, CheckCircle } from 'lucide-react';
import { productsAPI } from '../services/api';

const VideoReviewSection = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const fetchVideoReviews = useCallback(async () => {
    try {
      const response = await productsAPI.getVideoReviews(productId);
      setReviews(response.data);
    } catch (error) {
      // Silent fail - show empty state
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchVideoReviews();
  }, [fetchVideoReviews]);

  if (loading) {
    return (
      <div className="space-y-4 mt-8">
        <h2 className="text-2xl font-bold text-gray-900">Verified Video Reviews</h2>
        <p className="text-gray-600">Loading reviews...</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="space-y-4 mt-8">
        <h2 className="text-2xl font-bold text-gray-900">Verified Video Reviews</h2>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <Video className="w-12 h-12 mx-auto text-blue-600 mb-3" />
          <p className="text-blue-900 font-medium">No video reviews yet</p>
          <p className="text-blue-700 text-sm mt-1">
            Be the first to request a real video review from verified creators!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Verified Video Reviews
          <span className="ml-3 text-lg font-normal text-gray-600">({reviews.length})</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Video Thumbnail */}
            <div
              className="relative aspect-video bg-gray-900 cursor-pointer group"
              onClick={() => setSelectedVideo(review)}
            >
              {review.thumbnail_url ? (
                <img
                  src={review.thumbnail_url}
                  alt="Video thumbnail"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Video className="w-16 h-16 text-gray-600" />
                </div>
              )}
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:bg-opacity-100 group-hover:scale-110 transition-all">
                  <Play className="w-8 h-8 text-gray-900 ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                {Math.floor(review.duration / 60)}:{(review.duration % 60).toString().padStart(2, '0')}
              </div>

              {/* Verified Badge */}
              {review.is_verified && (
                <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </div>
              )}
            </div>

            {/* Review Info */}
            <div className="p-4 space-y-3">
              {/* Creator Info */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-semibold">
                  {review.creator_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{review.creator_name}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {review.views.toLocaleString()} views
                </div>
                <div className="flex items-center">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  {review.likes} likes
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white text-2xl hover:text-gray-300"
            >
              ✕
            </button>
            
            <div className="bg-white rounded-lg overflow-hidden">
              {/* Mock Video Player */}
              <div className="aspect-video bg-gray-900 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Video className="w-16 h-16 mx-auto text-white" />
                  <p className="text-white font-medium">Mock Video Player</p>
                  <p className="text-gray-400 text-sm">Video URL: {selectedVideo.video_url}</p>
                  <p className="text-gray-400 text-sm">
                    In production, this will be a real video player (HTML5 video or YouTube embed)
                  </p>
                </div>
              </div>
              
              <div className="p-4">
                <p className="font-medium text-gray-900">{selectedVideo.creator_name}</p>
                <p className="text-sm text-gray-600">
                  Posted on {new Date(selectedVideo.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoReviewSection;
