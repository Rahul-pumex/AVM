import EntityListPage from '@/components/common/EntityListPage';
import { entityConfigs } from '@/config/entityConfig';

export default function IncidentsPage() {
  return (
    <EntityListPage
      entityConfig={entityConfigs.incidents}
      activePage="incidents"
    />
  );
}

