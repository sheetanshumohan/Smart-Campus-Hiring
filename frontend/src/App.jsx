import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentJobs from './pages/student/Jobs';
import StudentApplications from './pages/student/Applications';
import StudentAssessments from './pages/student/Assessments';
import StudentTest from './pages/student/TestPage';
import StudentTestResult from './pages/student/TestResult';
import StudentMockInterview from './pages/student/MockInterview';
import StudentCoding from './pages/student/Coding';
import StudentCodingInterview from './pages/student/CodingInterview';
import StudentSkillGap from './pages/student/SkillGap';
import StudentAIChatbot from './pages/student/AIChatbot';
import StudentResumeAnalysis from './pages/student/ResumeAnalysis';
import StudentPlacementPrediction from './pages/student/PlacementPrediction';
import RecruiterDashboard from './pages/recruiter/Dashboard';
import RecruiterPostJob from './pages/recruiter/PostJob';
import RecruiterCandidatePool from './pages/recruiter/CandidatePool';
import RecruiterInterviewSchedule from './pages/recruiter/InterviewSchedule';
import RecruiterAnalytics from './pages/recruiter/Analytics';
import RecruiterAIRanking from './pages/recruiter/AIRanking';
import RecruiterManageJobs from './pages/recruiter/ManageJobs.jsx';
import RecruiterCompanyProfile from './pages/recruiter/CompanyProfile.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminManageStudents from './pages/admin/ManageStudents.jsx';
import AdminManageCompanies from './pages/admin/ManageCompanies.jsx';
import AdminAnalytics from './pages/admin/AdminAnalytics.jsx';
import AdminManageJobs from './pages/admin/ManageJobs.jsx';
import AdminManageAssessments from './pages/admin/ManageAssessments.jsx';
import SettingsPage from './pages/Settings';
import NotificationsPage from './pages/Notifications';
import AdminManageEvents from './pages/admin/ManageEvents.jsx';
import AdminAISettings from './pages/admin/AISettings.jsx';
import AdminUserManagement from './pages/admin/UserManagement.jsx';
import AdminRolesPermissions from './pages/admin/RolesPermissions.jsx';
import AdminSystemSettings from './pages/admin/SystemSettings.jsx';
import AdminProctoring from './pages/admin/ProctoringDashboard.jsx';



function App() {
  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/jobs" element={<StudentJobs />} />
        <Route path="/student/applications" element={<StudentApplications />} />
        <Route path="/student/assessments" element={<StudentAssessments />} />
        <Route path="/student/test/:id" element={<StudentTest />} />
        <Route path="/student/test/:id/result" element={<StudentTestResult />} />
        <Route path="/student/mock-interview" element={<StudentMockInterview />} />
        <Route path="/student/coding" element={<StudentCoding />} />
        <Route path="/student/coding-interview/:roomId" element={<StudentCodingInterview />} />
        <Route path="/student/skill-gap" element={<StudentSkillGap />} />
        <Route path="/student/chatbot" element={<StudentAIChatbot />} />
        <Route path="/student/resume-analysis" element={<StudentResumeAnalysis />} />
        <Route path="/student/placement-prediction" element={<StudentPlacementPrediction />} />
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/jobs/create" element={<RecruiterPostJob />} />
        <Route path="/recruiter/candidates/:jobId" element={<RecruiterCandidatePool />} />
        <Route path="/recruiter/schedule" element={<RecruiterInterviewSchedule />} />
        <Route path="/recruiter/analytics" element={<RecruiterAnalytics />} />
        <Route path="/recruiter/ai-ranking/:jobId" element={<RecruiterAIRanking />} />
        <Route path="/recruiter/jobs" element={<RecruiterManageJobs />} />
        <Route path="/recruiter/company-profile" element={<RecruiterCompanyProfile />} />
        <Route path="/student/settings" element={<SettingsPage />} />
        <Route path="/recruiter/settings" element={<SettingsPage />} />
        <Route path="/student/notifications" element={<NotificationsPage />} />
        <Route path="/recruiter/notifications" element={<NotificationsPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminManageStudents />} />
        <Route path="/admin/companies" element={<AdminManageCompanies />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/jobs" element={<AdminManageJobs />} />
        <Route path="/admin/assessments" element={<AdminManageAssessments />} />
        <Route path="/admin/events" element={<AdminManageEvents />} />
        <Route path="/admin/ai-settings" element={<AdminAISettings />} />
        <Route path="/admin/user-management" element={<AdminUserManagement />} />
        <Route path="/admin/user-management/roles" element={<AdminRolesPermissions />} />
        <Route path="/admin/system-settings" element={<AdminSystemSettings />} />
        <Route path="/admin/proctoring/:id" element={<AdminProctoring />} />





      
      </Routes>
    </Router>
  );
}

export default App;
