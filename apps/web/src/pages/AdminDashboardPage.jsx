import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../contexts/AdminAuthContext';
import AdminLayout from '../components/AdminLayout';

function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user, token, logout, isAuthenticated, loading } = useAdminAuth();
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    fetchStats();
  }, [isAuthenticated, loading, token]);

  async function fetchStats() {
    try {
      const response = await fetch('http://localhost:4000/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.ok) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setStatsLoading(false);
    }
  }

  if (loading || !isAuthenticated) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Welcome, {user?.first_name || 'Admin'}</p>
          </div>
          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats Grid */}
        {statsLoading ? (
          <div className="text-center py-8">Loading stats...</div>
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Categories"
              value={stats.categories}
              icon="📁"
              color="blue"
              link="/admin/categories"
            />
            <StatCard
              title="Groups"
              value={stats.groups}
              icon="👥"
              color="purple"
              link="/admin/groups"
            />
            <StatCard
              title="Total Posts"
              value={stats.posts}
              icon="📝"
              color="green"
              link="/admin/posts"
            />
            <StatCard
              title="Published Posts"
              value={stats.postsPublished}
              icon="✅"
              color="indigo"
            />
          </div>
        ) : null}

        {/* More Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Draft Posts"
              value={stats.postsDraft}
              icon="✏️"
              color="yellow"
            />
            <StatCard
              title="Pages"
              value={stats.pages}
              icon="📄"
              color="pink"
            />
            <StatCard
              title="Media"
              value={stats.media}
              icon="🖼️"
              color="orange"
            />
            <StatCard
              title="Recruitments"
              value={stats.recruitments}
              icon="💼"
              color="teal"
            />
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickActionButton title="Add Category" icon="➕" color="blue" link="/admin/categories/new" />
            <QuickActionButton title="Add Post" icon="✍️" color="green" link="/admin/posts/new" />
            <QuickActionButton title="View Site Settings" icon="⚙️" color="gray" link="/admin/settings" />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon, color, link }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    pink: 'bg-pink-50 text-pink-600 border-pink-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    teal: 'bg-teal-50 text-teal-600 border-teal-200',
    gray: 'bg-gray-50 text-gray-600 border-gray-200',
  };

  const content = (
    <div className={`border-2 rounded-lg p-6 ${colorClasses[color]}`}>
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );

  if (link) {
    return <a href={link}>{content}</a>;
  }

  return content;
}

function QuickActionButton({ title, icon, color, link }) {
  const colorClasses = {
    blue: 'bg-blue-600 hover:bg-blue-700',
    green: 'bg-green-600 hover:bg-green-700',
    gray: 'bg-gray-600 hover:bg-gray-700',
  };

  return (
    <a
      href={link}
      className={`${colorClasses[color]} text-white font-semibold py-3 rounded-lg text-center transition-colors`}
    >
      <div className="text-2xl mb-1">{icon}</div>
      <div>{title}</div>
    </a>
  );
}

export default AdminDashboardPage;
