import EditPage from '@/components/common/EditPage';
import { entityConfigs } from '@/config/entityConfig';

export default function EditIncidentPage() {
  return (
    <EditPage
      entityConfig={entityConfigs.incidents}
      activePage="incidents"
    />
  );
}

