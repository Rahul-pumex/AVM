'use client';

interface StatCardProps {
  title: string;
  value: number;
  icon?: React.ReactNode;
}

function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{title}</p>
        </div>
        {icon && (
          <div className="text-blue-600">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardStats() {
  // Hardcoded data as requested
  const stats = [
    { title: 'Customers', value: 2 },
    { title: 'Properties', value: 5 },
    { title: 'Users', value: 10 },
    { title: 'Incidents', value: 110 },
    { title: 'Incident Approvals', value: 5 },
    { title: 'Playback Request', value: 22 },
    { title: 'Playback Approval', value: 2 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
        />
      ))}
    </div>
  );
}
