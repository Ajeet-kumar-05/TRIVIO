import React, { useState, useEffect, useCallback } from 'react';
import { Video, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { useAuth } from '../context/AuthContext';
import { toast } from '../hooks/use-toast';
import { reviewRequestsAPI } from '../services/api';

const ReviewRequestButton = ({ productId }) => {
  const { isAuthenticated } = useAuth();
  const [hasRequested, setHasRequested] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const checkExistingRequest = useCallback(async () => {
    try {
      const response = await reviewRequestsAPI.getAll();
      const existingRequest = response.data.find(
        req => req.product_id === productId && 
        (req.status === 'pending' || req.status === 'assigned')
      );
      setHasRequested(!!existingRequest);
    } catch (error) {
      // Silent fail - user can still try to request
    }
  }, [productId]);

  useEffect(() => {
    // Check if user already requested a review for this product
    if (isAuthenticated) {
      checkExistingRequest();
    }
  }, [productId, isAuthenticated, checkExistingRequest]);

  const handleRequestReview = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in required",
        description: "Please sign in to request a video review.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      await reviewRequestsAPI.create(productId);
      setHasRequested(true);
      toast({
        title: "Review requested!",
        description: "A verified creator will provide a video review within 24 hours.",
      });
    } catch (error) {
      toast({
        title: "Request failed",
        description: error.response?.data?.detail || "Failed to request review.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (hasRequested) {
    return (
      <Button variant="outline" disabled className="w-full sm:w-auto">
        <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
        Review Requested
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      className="w-full sm:w-auto border-blue-600 text-blue-600 hover:bg-blue-50"
      onClick={handleRequestReview}
      disabled={isLoading}
    >
      <Video className="w-4 h-4 mr-2" />
      {isLoading ? 'Requesting...' : 'Request Real Video Review'}
    </Button>
  );
};

export default ReviewRequestButton;
