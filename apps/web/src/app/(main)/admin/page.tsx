import { AdminDashboard } from '../../../features/admin/admin-dashboard';
import { AdminGuard } from '../../../features/admin/admin-guard';

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminDashboard />
    </AdminGuard>
  );
}
