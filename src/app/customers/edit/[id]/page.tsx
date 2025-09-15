'use client';

import EditPage from '@/components/common/EditPage';
import { entityConfigs } from '@/config/entityConfig';

export default function EditCustomerPage() {
  return (
    <EditPage 
      entityConfig={entityConfigs.customers}
      activePage="customers"
    />
  );
}