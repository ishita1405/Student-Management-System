import React from 'react'
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";


const AppRouter = () => {
  return (
    <div>
      <Navbar />
    </div>
  )
}

export default AppRouter

// import { Navigate, Route, Routes } from "react-router-dom";
// import { useAuth } from "../context/AuthContext.jsx";
// import MainLayout from "../layouts/MainLayout.jsx";
// import Loader from "../components/Loader.jsx";

// import Login from "../pages/Login.jsx";
// import Register from "../pages/Register.jsx";
// import Dashboard from "../pages/Dashboard.jsx";
// import Students from "../pages/Students.jsx";
// import StudentDetails from "../pages/StudentDetail.jsx";
// import AddStudent from "../pages/AddStudent.jsx";
// import EditStudent from "../pages/EditStudent.jsx";
// import Profile from "../pages/Profile.jsx";
// import Settings from "../pages/Settings.jsx";
// import NotFound from "../pages/NotFound.jsx";

// function ProtectedRoute({ children }) {
//   const { isAuthenticated, loading } = useAuth();

//   if (loading) {
//     return (
//       <div className="flex h-screen items-center justify-center bg-canvas">
//         <Loader label="Checking your session" />
//       </div>
//     );
//   }

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

// function GuestRoute({ children }) {
//   const { isAuthenticated, loading } = useAuth();
//   if (loading) return null;
//   if (isAuthenticated) return <Navigate to="/dashboard" replace />;
//   return children;
// }

// export default function AppRouter() {
//   return (
//     <Routes>
//       <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
//       <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

//       <Route
//         path="/"
//         element={
//           <ProtectedRoute>
//             <MainLayout />
//           </ProtectedRoute>
//         }
//       >
//         <Route index element={<Navigate to="/dashboard" replace />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="students" element={<Students />} />
//         <Route path="students/new" element={<AddStudent />} />
//         <Route path="students/:id" element={<StudentDetails />} />
//         <Route path="students/:id/edit" element={<EditStudent />} />
//         <Route path="profile" element={<Profile />} />
//         <Route path="settings" element={<Settings />} />
//       </Route>

//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }
