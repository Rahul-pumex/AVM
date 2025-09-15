'use client';

import EntityListPage from '@/components/common/EntityListPage';
import { entityConfigs } from '@/config/entityConfig';

export default function PropertiesPage() {
  return (
    <EntityListPage 
      entityConfig={entityConfigs.properties}
      activePage="properties"
    />
  );
}
