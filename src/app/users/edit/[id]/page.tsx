'use client';

import EditPage from '@/components/common/EditPage';
import { entityConfigs } from '@/config/entityConfig';

export default function EditUserPage() {
  return (
    <EditPage 
      entityConfig={entityConfigs.users}
      activePage="users"
    />
  );
}

