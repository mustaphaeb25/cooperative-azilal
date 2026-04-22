import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phoneNumber: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export function Profile() {
  const { t } = useTranslation();
  const { user, updateUser } = useAuthStore();
  const { addToast } = useUIStore();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      phoneNumber: user?.phoneNumber || '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      const res = await authService.updateProfile(data);
      if (res.success) {
        updateUser(res.data);
        addToast({ type: 'success', message: 'Profile updated successfully' });
      }
    } catch (error) {
      addToast({ type: 'error', message: 'Failed to update profile' });
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-secondary-500">Please login to view your profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-8">My Profile</h1>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Account Information</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Full Name"
                error={errors.name?.message}
                {...register('name')}
              />
              
              <Input
                label="Email"
                type="email"
                value={user.email}
                disabled
                helperText="Email cannot be changed"
              />
              
              <Input
                label="Phone Number"
                type="tel"
                error={errors.phoneNumber?.message}
                {...register('phoneNumber')}
              />

              <Button type="submit" isLoading={isLoading}>
                Save Changes
              </Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Account Status</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-secondary-600">Email Verified</span>
                <span className={user.isEmailVerified ? 'text-green-600' : 'text-yellow-600'}>
                  {user.isEmailVerified ? 'Verified' : 'Not Verified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Account Type</span>
                <span className="text-secondary-900 capitalize">{user.role.toLowerCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-600">Member Since</span>
                <span className="text-secondary-900">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Profile;