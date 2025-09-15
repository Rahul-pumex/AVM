'use client';

import EntityListPage from '@/components/common/EntityListPage';
import { entityConfigs } from '@/config/entityConfig';

export default function CustomersPage() {
  return (
    <EntityListPage 
      entityConfig={entityConfigs.customers}
      activePage="customers"
    />
  );
}