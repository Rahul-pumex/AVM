'use client';

import EditPage from '@/components/common/EditPage';
import { entityConfigs } from '@/config/entityConfig';

export default function EditPropertyPage() {
  return (
    <EditPage 
      entityConfig={entityConfigs.properties}
      activePage="properties"
    />
  );
}
