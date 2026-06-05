import { useState, useMemo } from "react";

// Helper to determine priority
const getPriorityWeight = (type) => {
  const normType = type.toLowerCase();

  if (normType === "placement") return 3;
  if (normType === "result") return 2;
  if (normType === "event") return 1;

  return 0;
};

// Mock notifications
const mockNotifications = [
 {
"ID": "d146095a-0d86-4a34-9e69-3900a14576bc",
"Type": "Result",
"Message": "mid-sem",
"Timestamp": "2026-04-22 17:51:30"
},
{
"ID": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
"Type": "Placement",
"Message": "CSX Corporation hiring",
"Timestamp": "2026-04-22 17:51:18"
},
{
"ID": "81589ada-0ad3-4f77-9554-f52fb558e09d", 
"Type": "Event",
"Message": "farewell",
"Timestamp": "2026-04-22 17:51:06"
},
{
"ID": "0005513a-142b-4bbc-8678-eefec65e1ede", 
"Type": "Result",
"Message": "mid-sem",
"Timestamp": "2026-04-22 17:50:54"

},
{
"ID": "ea836726-c25e-4f21-a72f-544a6af8a37f", 
"Type": "Result",
"Message": "project-review",
"Timestamp": "2026-04-22 17:50:42"
},
{
"ID": "003cb427-8fc6-47f7-bb00-be228f6b0d2c",
"Type":"Result",
"Message": "external",
"Timestamp": "2026-04-22 17:50:30"
},
{
"ID": "003cb427-8fc6-47f7-bb00-be228f6b0d2c",
"Type":"Result",
"Message": "external",
"Timestamp": "2026-04-22 17:50:30"
},
{
"ID": "e5c4ff20-31bf-4d40-8f02-72fda59e8918", 
"Type": "Result",
"Message": "project-review",
"Timestamp": "2026-04-22 17:50:18"
},
{
"ID": "1cfce5ee-ad37-4894-8946-d707627176a5", 
"Type": "Event",
"Message": "tech-fest",
"Timestamp": "2026-04-22 17:50:06"
},
{
"ID": "cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8", 
"Type": "Result",
"Message": "project-review",
"Timestamp": "2026-04-22 17:49:54"
}
];

export default function App() {
  const [notifications] = useState(mockNotifications);
  const [topN, setTopN] = useState(10);

  const priorityInbox = useMemo(() => {
    const sorted = [...notifications].sort((a, b) => {
      const weightA = getPriorityWeight(a.Type);
      const weightB = getPriorityWeight(b.Type);

      // Sort by priority first
      if (weightA !== weightB) {
        return weightB - weightA;
      }

      // Then by latest timestamp
      const timeA = new Date(a.Timestamp.replace(" ", "T")).getTime();
      const timeB = new Date(b.Timestamp.replace(" ", "T")).getTime();

      return timeB - timeA;
    });

    return sorted.slice(0, topN);
  }, [notifications, topN]);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        fontFamily: "Arial, sans-serif",
        padding: "20px"
      }}
    >
      <h1>📩 Campus Priority Inbox</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>
          Show Notifications:
          <select
            value={topN}
            onChange={(e) => setTopN(Number(e.target.value))}
            style={{
              marginLeft: "10px",
              padding: "5px"
            }}
          >
            <option value={10}>Top 10</option>
            <option value={15}>Top 15</option>
            <option value={20}>Top 20</option>
          </select>
        </label>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}
      >
        {priorityInbox.map((notif) => {
          const priority = getPriorityWeight(notif.Type);

          return (
            <div
              key={notif.ID}
              style={{
                border: "1px solid #ddd",
                borderLeft: `6px solid ${
                  priority === 3
                    ? "red"
                    : priority === 2
                    ? "orange"
                    : "dodgerblue"
                }`,
                borderRadius: "8px",
                padding: "12px",
                backgroundColor: "#fafafa",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px"
                }}
              >
                <strong>{notif.Type}</strong>
                <small>{notif.Timestamp}</small>
              </div>

              <p style={{ margin: 0 }}>{notif.Message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}