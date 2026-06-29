import React from 'react'
import Sidebar from "../components/Sidebar.jsx";
import Dashboard from "../components/Sidebar.jsx";
import AddStudent from "../pages/AddStudent.jsx";
import Profile from "../pages/Profile.jsx";
import Setting from "../pages/settings.jsx";
const Dashboard = () => {
  return (
    <div>
        <Sidebar />
        <Dashboard />
        <AddStudent />
        <Profile />
        <Settings />

    </div>
  )
}

export default Dashboard
