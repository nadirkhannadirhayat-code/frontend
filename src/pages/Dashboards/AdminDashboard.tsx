// src/pages/dashboards/AdminDashboard.tsx
import { useEffect, useState } from "react";
import UserManagerment from "../../services/UserManagerment";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import toast from "react-hot-toast";
import ThreeDotLoader from "../../components/ThreeDotLoader";

interface PendingUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  employee_number: string;
}

export default function AdminDashboard() {
  const [pending, setPending] = useState<PendingUser[]>([]);
  const [sending, setSending] = useState<boolean>(false);

  const fetchPending = () => {
    UserManagerment.FetchpendingRequests()
      .then((r) => {
        setPending(r.requests);
        console.log("we got Pending ", r);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const handleDecision = async (id: number, action: "approve" | "reject") => {
    const payload = {
      user_id: id,
      action: action,
    };
    console.log("payload we Sending: ", payload);
    setSending(true);
    UserManagerment.ApproveRequest(payload)
      .then(() => {
        const text = action === "approve" ? "Approved" : "Rejected";
        console.log("text: ", text);
        toast.success(`Request ${text} Successfully`);
        console.log("toast appears");
        fetchPending();
      })
      .catch((e) => {
        console.error(e);
      })
      .finally(() => {
        setSending(false);
      });
  };

  useEffect(() => {
    fetchPending();
  }, []);

  return (
    <div className="p-6">
      {sending && (
        <span>
          Sending <ThreeDotLoader />
        </span>
      )}

      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="text-gray-600 mb-4">Manage pending user registrations</p>

      {pending.length === 0 ? (
        <p>No pending registrations 🎉</p>
      ) : (
        <div className="space-y-4">
          {pending.map((u) => (
            <div
              key={u.id}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-medium">
                  {u.first_name} {u.last_name} ({u.username})
                </p>
                <p className="text-sm text-gray-500">{u.email}</p>
                <p className="text-sm text-gray-500">
                  Employee #: {u.employee_number}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => handleDecision(u.id, "approve")}
                  className="px-2 py-1 flex items-center min-w-[78px] text-[12px] gap-2 bg-green-500 text-white rounded-lg"
                >
                  <ThumbsUp size={12} />
                  Approve
                </button>
                <button
                  onClick={() => handleDecision(u.id, "reject")}
                  className="px-2 py-1 flex items-center min-w-[78px] text-[12px] gap-2 bg-red-500 text-white rounded-lg"
                >
                  <ThumbsDown size={12} />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
