import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const DangerZone = ({ onDeleteAccount, onLogout }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    password: '',
    confirmText: '',
    understood: false
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleDeleteConfirmationChange = (field, value) => {
    setDeleteConfirmation(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateDeleteForm = () => {
    const newErrors = {};
    
    if (!deleteConfirmation?.password) {
      newErrors.password = 'Password is required to delete account';
    }
    
    if (deleteConfirmation?.confirmText !== 'DELETE MY ACCOUNT') {
      newErrors.confirmText = 'Please type "DELETE MY ACCOUNT" to confirm';
    }
    
    if (!deleteConfirmation?.understood) {
      newErrors.understood = 'You must acknowledge that this action cannot be undone';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleDeleteAccount = async () => {
    if (!validateDeleteForm()) return;

    setIsDeleting(true);
    try {
      await onDeleteAccount(deleteConfirmation?.password);
    } catch (error) {
      console.error('Failed to delete account:', error);
      setErrors({ password: 'Invalid password or deletion failed' });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteConfirmation({
      password: '',
      confirmText: '',
      understood: false
    });
    setErrors({});
  };

  return (
    <>
      <div className="bg-card rounded-xl border border-destructive/20 shadow-elevation-1 mb-6">
        {/* Header */}
        <div 
          className="flex items-center justify-between p-6 cursor-pointer hover:bg-destructive/5 transition-colors duration-200"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Icon name="AlertTriangle" size={20} className="text-destructive" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground font-inter">
                Danger Zone
              </h3>
              <p className="text-sm text-muted-foreground font-inter">
                Irreversible and destructive actions
              </p>
            </div>
          </div>
          <Icon 
            name="ChevronDown" 
            size={20} 
            className={`text-muted-foreground transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </div>

        {/* Content */}
        {isExpanded && (
          <div className="px-6 pb-6 border-t border-destructive/20">
            <div className="pt-6 space-y-6">
              {/* Logout Section */}
              <div className="flex items-center justify-between p-4 bg-warning/5 border border-warning/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="LogOut" size={20} className="text-warning" />
                  <div>
                    <h4 className="text-base font-medium text-foreground font-inter">
                      Sign Out
                    </h4>
                    <p className="text-sm text-muted-foreground font-inter">
                      Sign out from your account on this device
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  iconName="LogOut"
                  iconPosition="left"
                  onClick={onLogout}
                  className="text-warning border-warning hover:bg-warning hover:text-warning-foreground"
                >
                  Sign Out
                </Button>
              </div>

              {/* Account Deletion Section */}
              <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <Icon name="Trash2" size={20} className="text-destructive mt-1" />
                    <div>
                      <h4 className="text-base font-medium text-foreground font-inter mb-2">
                        Delete Account
                      </h4>
                      <div className="space-y-2 text-sm text-muted-foreground font-inter">
                        <p>Once you delete your account, there is no going back.</p>
                        <p>This action will permanently:</p>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                          <li>Delete your profile and account data</li>
                          <li>Remove all your watchlists and preferences</li>
                          <li>Cancel any active subscriptions</li>
                          <li>Delete your transaction history</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button
                    variant="destructive"
                    iconName="Trash2"
                    iconPosition="left"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-card rounded-xl border border-border shadow-elevation-4 w-full max-w-md mx-4 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <Icon name="AlertTriangle" size={24} className="text-destructive" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground font-inter">
                  Delete Account
                </h3>
                <p className="text-sm text-muted-foreground font-inter">
                  This action cannot be undone
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive font-inter">
                  <strong>Warning:</strong> This will permanently delete your account and all associated data. 
                  This action cannot be reversed.
                </p>
              </div>

              <Input
                label="Password"
                type="password"
                value={deleteConfirmation?.password}
                onChange={(e) => handleDeleteConfirmationChange('password', e?.target?.value)}
                error={errors?.password}
                required
                placeholder="Enter your password"
                description="Confirm your identity to proceed"
              />

              <Input
                label="Confirmation"
                type="text"
                value={deleteConfirmation?.confirmText}
                onChange={(e) => handleDeleteConfirmationChange('confirmText', e?.target?.value)}
                error={errors?.confirmText}
                required
                placeholder="Type: DELETE MY ACCOUNT"
                description="Type 'DELETE MY ACCOUNT' to confirm"
              />

              <div className="space-y-2">
                <Checkbox
                  checked={deleteConfirmation?.understood}
                  onChange={(e) => handleDeleteConfirmationChange('understood', e?.target?.checked)}
                  label="I understand that this action cannot be undone"
                  error={errors?.understood}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={handleCancelDelete}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                loading={isDeleting}
                onClick={handleDeleteAccount}
                iconName="Trash2"
                iconPosition="left"
                className="flex-1"
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DangerZone;