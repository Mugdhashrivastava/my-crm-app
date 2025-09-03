import React, { useState, useEffect } from 'react';
import { Users, Building2, DollarSign, TrendingUp, Calendar, Phone, Mail, CheckCircle } from 'lucide-react';
import { DashboardStats } from '../../types';
import { getContacts, getCompanies, getDeals, getActivities } from '../../utils/storage';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalContacts: 0,
    totalCompanies: 0,
    activeDeals: 0,
    totalRevenue: 0,
    recentActivities: [],
  });

  useEffect(() => {
    const contacts = getContacts();
    const companies = getCompanies();
    const deals = getDeals();
    const activities = getActivities();

    const activeDeals = deals.filter(d => !['closed-won', 'closed-lost'].includes(d.stage));
    const totalRevenue = deals.filter(d => d.stage === 'closed-won').reduce((sum, d) => sum + d.value, 0);
    const recentActivities = activities.slice(-5).reverse();

    setStats({
      totalContacts: contacts.length,
      totalCompanies: companies.length,
      activeDeals: activeDeals.length,
      totalRevenue,
      recentActivities,
    });
  }, []);

  const statCards = [
    {
      title: 'Total Contacts',
      value: stats.totalContacts.toString(),
      icon: Users,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900',
    },
    {
      title: 'Companies',
      value: stats.totalCompanies.toString(),
      icon: Building2,
      color: 'text-green-600 bg-green-100 dark:bg-green-900',
    },
    {
      title: 'Active Deals',
      value: stats.activeDeals.toString(),
      icon: TrendingUp,
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900',
    },
    {
      title: 'Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900',
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call': return Phone;
      case 'email': return Mail;
      case 'meeting': return Calendar;
      case 'task': return CheckCircle;
      default: return Calendar;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">{card.title}</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activities</h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {stats.recentActivities.length > 0 ? (
            stats.recentActivities.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              return (
                <div key={activity.id} className="p-4 flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${
                    activity.completed 
                      ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400'
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {activity.completed && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No recent activities
            </div>
          )}
        </div>
      </div>
    </div>
  );
};