// src/pages/dashboards/MemberDashboard.tsx

export default function MemberDashboard() {
  const userInfo = JSON.parse(localStorage.getItem("user_info") || "{}");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Member Dashboard</h1>
      <p className="mt-2">Welcome back, {userInfo?.first_name}!</p>
      <p className="text-gray-500">You are visiting the Member dashboard.</p>
      <p className="text-gray-500">Page is under construction.</p>
    </div>
  );
}
