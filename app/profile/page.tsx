import { FiUser, FiPackage, FiHeart, FiMapPin, FiShield, FiBell, FiCreditCard } from 'react-icons/fi';

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-brand/10 text-brand flex items-center justify-center">
          <FiUser className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">Your Profile</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your account, orders, and preferences</p>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiPackage /> Orders</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">You have no recent orders.</div>
        </div>
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiHeart /> Wishlist</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Save items you love to view later.</div>
        </div>
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiMapPin /> Addresses</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Add a shipping address for a faster checkout.</div>
        </div>
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiCreditCard /> Payment methods</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Securely store cards for future purchases.</div>
        </div>
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiShield /> Security</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Update password and enable extra protections.</div>
        </div>
        <div className="card p-6 space-y-4">
          <div className="font-medium flex items-center gap-2"><FiBell /> Notifications</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Choose what updates you want to receive.</div>
        </div>
      </section>
    </div>
  );
}
