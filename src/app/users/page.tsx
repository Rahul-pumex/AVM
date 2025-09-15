'use client';

import EntityListPage from '@/components/common/EntityListPage';
import { entityConfigs } from '@/config/entityConfig';

export default function UsersPage() {
  return (
    <EntityListPage 
      entityConfig={entityConfigs.users}
      activePage="users"
    />
  );
}

