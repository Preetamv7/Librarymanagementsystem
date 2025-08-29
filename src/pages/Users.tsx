import { useState } from 'react';
import { Plus, Search, Edit, Trash2, UserCheck, UserX, Mail, Phone, MapPin } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import type { User } from '../types';
import './Users.css';

export function Users() {
  const { users, deleteUser, updateUser, addNotification } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'member' | 'librarian'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && user.isActive) ||
      (statusFilter === 'inactive' && !user.isActive);

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleToggleUserStatus = (user: User) => {
    const updatedUser = { ...user, isActive: !user.isActive };
    updateUser(updatedUser);
    addNotification({
      type: 'success',
      message: `User ${updatedUser.isActive ? 'activated' : 'deactivated'} successfully`
    });
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(userId);
      addNotification({
        type: 'success',
        message: 'User deleted successfully'
      });
    }
  };

  const members = users.filter(u => u.role === 'member');
  const librarians = users.filter(u => u.role === 'librarian');
  const activeUsers = users.filter(u => u.isActive);

  return (
    <div className="users">
      <div className="users__header">
        <div className="users__title">
          <h1>User Management</h1>
          <p>Manage library members and staff</p>
        </div>
        <button 
          className="btn btn--primary"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={20} />
          Add User
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="users__stats">
        <div className="stat-card stat-card--blue">
          <div className="stat-card__icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{activeUsers.length}</div>
            <div className="stat-card__title">Active Users</div>
            <div className="stat-card__subtitle">Currently registered</div>
          </div>
        </div>
        
        <div className="stat-card stat-card--green">
          <div className="stat-card__icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{members.length}</div>
            <div className="stat-card__title">Members</div>
            <div className="stat-card__subtitle">Library patrons</div>
          </div>
        </div>

        <div className="stat-card stat-card--purple">
          <div className="stat-card__icon">
            <UserCheck size={24} />
          </div>
          <div className="stat-card__content">
            <div className="stat-card__value">{librarians.length}</div>
            <div className="stat-card__title">Librarians</div>
            <div className="stat-card__subtitle">Staff members</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="users__filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | 'member' | 'librarian')}
          >
            <option value="all">All Roles</option>
            <option value="member">Members</option>
            <option value="librarian">Librarians</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Users List */}
      <div className="users__results">
        <div className="users__count">
          {filteredUsers.length} users found
        </div>

        <div className="users__grid">
          {filteredUsers.map(user => (
            <div key={user.id} className="user-card">
              <div className="user-card__header">
                <div className="user-card__avatar">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </div>
                <div className="user-card__status">
                  <span className={`status-badge status-badge--${user.isActive ? 'active' : 'inactive'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className={`role-badge role-badge--${user.role}`}>
                    {user.role}
                  </span>
                </div>
              </div>

              <div className="user-card__content">
                <h3 className="user-card__name">
                  {user.firstName} {user.lastName}
                </h3>
                
                <div className="user-card__info">
                  <div className="user-card__info-item">
                    <Mail size={16} />
                    <span>{user.email}</span>
                  </div>
                  
                  {user.phone && (
                    <div className="user-card__info-item">
                      <Phone size={16} />
                      <span>{user.phone}</span>
                    </div>
                  )}
                  
                  {user.address && (
                    <div className="user-card__info-item">
                      <MapPin size={16} />
                      <span>{user.address}</span>
                    </div>
                  )}
                </div>

                <div className="user-card__meta">
                  <span>Joined: {user.joinDate.toLocaleDateString()}</span>
                </div>
              </div>

              <div className="user-card__actions">
                <button
                  className="btn btn--sm btn--outline"
                  onClick={() => {
                    addNotification({
                      type: 'info',
                      message: 'Edit user functionality coming soon!'
                    });
                  }}
                  title="Edit User"
                >
                  <Edit size={16} />
                </button>
                
                <button
                  className={`btn btn--sm ${user.isActive ? 'btn--warning' : 'btn--success'}`}
                  onClick={() => handleToggleUserStatus(user)}
                  title={user.isActive ? 'Deactivate User' : 'Activate User'}
                >
                  {user.isActive ? <UserX size={16} /> : <UserCheck size={16} />}
                </button>
                
                {user.role !== 'librarian' && (
                  <button
                    className="btn btn--sm btn--danger"
                    onClick={() => handleDeleteUser(user.id)}
                    title="Delete User"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__icon">👥</div>
            <h3>No users found</h3>
            <p>Try adjusting your search criteria or add new users.</p>
            <button 
              className="btn btn--primary"
              onClick={() => setShowAddForm(true)}
            >
              <Plus size={20} />
              Add First User
            </button>
          </div>
        )}
      </div>

      {/* TODO: Add User Form Modal */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2>Add New User</h2>
              <button
                className="modal__close"
                onClick={() => setShowAddForm(false)}
              >
                ×
              </button>
            </div>
            <div className="modal__content">
              <p>Add user form will be implemented soon!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
