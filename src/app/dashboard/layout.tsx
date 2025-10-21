// // app/dashboard/layout.tsx
// import { redirect } from "next/navigation";

// export default function DashboardLayout({ children }: { children: React.ReactNode }) {
//   // const user = getCurrentUser(); // Example auth check
//   if (!user) redirect("/login");

//   return (
//     <div>
//       <Sidebar />
//       <main>{children}</main>
//     </div>
//   );
// }


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dashboard-layout">
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}



// Deep nested layouts 

// app/
//  ├── layout.tsx
//  ├── dashboard/
//  │    ├── layout.tsx
//  │    ├── settings/
//  │    │    ├── layout.tsx
//  │    │    └── page.tsx
//  │    └── analytics/
//  │         └── page.tsx

