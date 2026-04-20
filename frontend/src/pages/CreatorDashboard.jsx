import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Video, Clock, CheckCircle2, Upload, AlertCircle, 
  TrendingUp, DollarSign, Award, Calendar 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { reviewRequestsAPI, walletAPI } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../components/ui/tabs';
import { toast } from '../hooks/use-toast';

const CreatorDashboard = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [availableTasks, setAvailableTasks] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [walletBalance, setWalletBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Fetch available tasks (pending requests)
      const availableResponse = await reviewRequestsAPI.getAll('pending');
      setAvailableTasks(availableResponse.data);

      // Fetch my assigned tasks
      const myTasksResponse = await reviewRequestsAPI.getCreatorTasks();
      setMyTasks(myTasksResponse.data);

      // Fetch wallet data
      const balanceResponse = await walletAPI.getBalance();
      setWalletBalance(balanceResponse.data.balance);

      const transactionsResponse = await walletAPI.getTransactions();
      setTransactions(transactionsResponse.data);

    } catch (error) {
      // Error fetching dashboard data - using toast from hook
      toast({
        title: "Error",
        description: "Failed to load dashboard data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // toast is from hook, not needed in deps

  useEffect(() => {
    if (!isAuthenticated || (user?.role !== 'creator' && user?.role !== 'admin')) {
      navigate('/');
      toast({
        title: "Access Denied",
        description: "You need to be a verified creator to access this page.",
        variant: "destructive",
      });
      return;
    }

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user, navigate, fetchData]); // toast is from hook, not needed

  const handleAcceptTask = async (taskId) => {
    try {
      await reviewRequestsAPI.acceptTask(taskId);
      toast({
        title: "Task accepted!",
        description: "You have 24 hours to complete this video review.",
      });
      fetchData(); // Refresh data
    } catch (error) {
      toast({
        title: "Failed to accept task",
        description: error.response?.data?.detail || "An error occurred.",
        variant: "destructive",
      });
    }
  };

  const handleUploadClick = (task) => {
    setSelectedTask(task);
    setVideoUrl('');
    setThumbnailUrl('');
    setUploadDialogOpen(true);
  };

  const handleUploadReview = async (e) => {
    e.preventDefault();
    
    if (!videoUrl) {
      toast({
        title: "Video URL required",
        description: "Please provide a video URL.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    try {
      await reviewRequestsAPI.uploadReview({
        review_request_id: selectedTask.id,
        video_url: videoUrl,
        thumbnail_url: thumbnailUrl || undefined,
        duration: 60
      });

      toast({
        title: "Review uploaded!",
        description: "Your video review has been submitted successfully. Reward credited!",
      });

      setUploadDialogOpen(false);
      fetchData(); // Refresh data
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error.response?.data?.detail || "Failed to upload review.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const end = new Date(deadline);
    const diff = end - now;
    
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m remaining`;
  };

  const getTaskStats = () => {
    const completed = myTasks.filter(t => t.status === 'completed').length;
    const assigned = myTasks.filter(t => t.status === 'assigned').length;
    const total = myTasks.length;
    const completionRate = total > 0 ? (completed / total * 100).toFixed(0) : 0;

    return { completed, assigned, total, completionRate };
  };

  const stats = getTaskStats();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Creator Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your video review tasks and earnings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Wallet Balance</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">${walletBalance.toFixed(2)}</p>
              </div>
              <DollarSign className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed Tasks</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.completed}</p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Tasks</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.assigned}</p>
              </div>
              <Clock className="w-10 h-10 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.completionRate}%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="available" className="space-y-6">
          <TabsList>
            <TabsTrigger value="available">
              Available Tasks ({availableTasks.length})
            </TabsTrigger>
            <TabsTrigger value="my-tasks">
              My Tasks ({myTasks.length})
            </TabsTrigger>
            <TabsTrigger value="earnings">
              Earnings
            </TabsTrigger>
          </TabsList>

          {/* Available Tasks Tab */}
          <TabsContent value="available" className="space-y-4">
            {availableTasks.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <Video className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600">No available tasks at the moment</p>
                <p className="text-sm text-gray-500 mt-2">Check back later for new review requests!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableTasks.map(task => (
                  <div key={task.id} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg">{task.product_name}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Requested by {task.requester_name}
                        </p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        ${task.reward_amount}
                      </span>
                    </div>

                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(task.created_at).toLocaleDateString()}
                    </div>

                    <Button
                      onClick={() => handleAcceptTask(task.id)}
                      className="w-full"
                    >
                      Accept Task
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* My Tasks Tab */}
          <TabsContent value="my-tasks" className="space-y-4">
            {myTasks.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <Clock className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600">You haven't accepted any tasks yet</p>
                <p className="text-sm text-gray-500 mt-2">Browse available tasks to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {myTasks.map(task => (
                  <div key={task.id} className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg">{task.product_name}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Requested by {task.requester_name}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.status === 'completed' 
                          ? 'bg-green-100 text-green-800'
                          : task.status === 'assigned'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </div>

                    {task.status === 'assigned' && (
                      <>
                        <div className="flex items-center justify-between mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                          <div className="flex items-center text-orange-800">
                            <AlertCircle className="w-5 h-5 mr-2" />
                            <span className="font-medium">{getTimeRemaining(task.deadline)}</span>
                          </div>
                          <span className="text-sm text-orange-700">
                            Reward: ${task.reward_amount}
                          </span>
                        </div>

                        <Button
                          onClick={() => handleUploadClick(task)}
                          className="w-full"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Video Review
                        </Button>
                      </>
                    )}

                    {task.status === 'completed' && (
                      <div className="flex items-center text-green-600 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        <span className="font-medium">Review completed and rewarded!</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Earnings Tab */}
          <TabsContent value="earnings" className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction History</h3>
              
              {transactions.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No transactions yet</p>
              ) : (
                <div className="space-y-3">
                  {transactions.map(txn => (
                    <div key={txn.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{txn.description}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(txn.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          txn.amount > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {txn.amount > 0 ? '+' : ''}${txn.amount.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          Balance: ${txn.balance_after.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Upload Dialog */}
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload Video Review</DialogTitle>
              <DialogDescription>
                {selectedTask && `For: ${selectedTask.product_name}`}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleUploadReview} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="videoUrl">Video URL *</Label>
                <Input
                  id="videoUrl"
                  placeholder="https://example.com/my-review-video.mp4"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  required
                />
                <p className="text-xs text-gray-500">
                  Mock upload: Paste any video URL for demonstration
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="thumbnailUrl">Thumbnail URL (Optional)</Label>
                <Input
                  id="thumbnailUrl"
                  placeholder="https://example.com/thumbnail.jpg"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> In production, you'll upload actual video files. 
                  For now, just paste any video URL to simulate the upload.
                </p>
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setUploadDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isUploading}>
                  {isUploading ? 'Uploading...' : 'Submit Review'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default CreatorDashboard;
