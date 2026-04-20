import React, { useState, useEffect, useCallback } from 'react';
import { Wallet } from 'lucide-react';
import { walletAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const WalletDisplay = () => {
  const { isAuthenticated, user } = useAuth();
  const [balance, setBalance] = useState(0);

  const fetchBalance = useCallback(async () => {
    try {
      const response = await walletAPI.getBalance();
      setBalance(response.data.balance);
    } catch (error) {
      // Silent fail - show 0 balance
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchBalance();
    }
  }, [isAuthenticated, user, fetchBalance]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
      <Wallet className="w-4 h-4 text-green-600" />
      <span className="text-sm font-medium text-green-900">
        ${balance.toFixed(2)}
      </span>
    </div>
  );
};

export default WalletDisplay;
