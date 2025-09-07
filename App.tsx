import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Parents from './pages/Parents';
import Teachers from './pages/Teachers';
import Staff from './pages/Staff';
import Notices from './pages/Notices';
import Events from './pages/Events';
import Attendance from './pages/Attendance';
import Results from './pages/Results';
import Academics from './pages/Academics';
import Accounting from './pages/Accounting';
import Library from './pages/Library';
import Transport from './pages/Transport';
import SmsServices from './pages/SmsServices';
import Routines from './pages/Routines';
import Homework from './pages/Homework';
import LoginPage from './pages/LoginPage';
import AcademicSettings from './pages/AcademicSettings';
import WebsiteCMS from './pages/WebsiteCMS';
import PublicWebsite from './pages/PublicWebsite';
import { mockUsers, mockAcademicYears, mockWebsiteContent, mockFeeInvoices } from './data/mockData';
import type { Page, User, AcademicYear, WebsiteContent, FeeInvoice } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Academic Year State
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(mockAcademicYears);
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<string>(
    academicYears.find(y => y.isCurrent)?.year || (academicYears[0]?.year || '')
  );

  // Centralized Invoices State for Payments
  const [invoices, setInvoices] = useState<FeeInvoice[]>(mockFeeInvoices);

  // Website CMS State
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(mockWebsiteContent);
  const [isViewingWebsite, setIsViewingWebsite] = useState<boolean>(false);
  const [showLogin, setShowLogin] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('login') === 'true' && !currentUser) {
        setShowLogin(true);
    }
  }, [currentUser]);

  const handleLogin = (username: string, password: string): boolean => {
    const user = mockUsers.find(u => u.username === username && u.password === password);
    if (user) {
      // In a real app, don't store the password in the state
      const { password, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      setCurrentPage('Dashboard'); // Reset to dashboard on login
      setIsViewingWebsite(false);
      setShowLogin(false); // Reset login view state
      
      if (window.history.pushState) {
          const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
          window.history.pushState({ path: newUrl }, '', newUrl);
      }
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowLogin(false);
  };

  const renderPage = () => {
    if (!currentUser) return null;

    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard user={currentUser} selectedAcademicYear={selectedAcademicYear} invoices={invoices} setInvoices={setInvoices} />;
      case 'Students':
        return <Students selectedAcademicYear={selectedAcademicYear} invoices={invoices} />;
      case 'Parents':
        return <Parents />;
      case 'Teachers':
        return <Teachers selectedAcademicYear={selectedAcademicYear} />;
      case 'Staff':
        return <Staff />;
      case 'Attendance':
        return <Attendance selectedAcademicYear={selectedAcademicYear} />;
      case 'Results':
        return <Results selectedAcademicYear={selectedAcademicYear} />;
      case 'Academics':
        return <Academics />;
      case 'Routines':
        return <Routines user={currentUser} selectedAcademicYear={selectedAcademicYear} />;
      case 'Homework':
        return <Homework selectedAcademicYear={selectedAcademicYear} />;
      case 'Library':
        return <Library selectedAcademicYear={selectedAcademicYear} />;
      case 'Accounting':
        return <Accounting selectedAcademicYear={selectedAcademicYear} invoices={invoices} setInvoices={setInvoices} />;
      case 'Transport':
        return <Transport selectedAcademicYear={selectedAcademicYear} />;
      case 'SMS Services':
        return <SmsServices selectedAcademicYear={selectedAcademicYear} />;
      case 'Notices':
        return <Notices selectedAcademicYear={selectedAcademicYear} />;
      case 'Academic Calendar':
        return <Events selectedAcademicYear={selectedAcademicYear} />;
      case 'Academic Settings':
        return <AcademicSettings academicYears={academicYears} setAcademicYears={setAcademicYears} />;
      case 'Website CMS':
        return <WebsiteCMS content={websiteContent} setContent={setWebsiteContent} />;
      default:
        return <Dashboard user={currentUser} selectedAcademicYear={selectedAcademicYear} invoices={invoices} setInvoices={setInvoices} />;
    }
  };

  if (!currentUser) {
    if (showLogin) {
        return <LoginPage onLogin={handleLogin} />;
    }
    return <PublicWebsite content={websiteContent} onShowLogin={() => setShowLogin(true)} />;
  }

  if (currentUser.role === 'admin' && isViewingWebsite) {
    return <PublicWebsite content={websiteContent} isPreview={true} setIsViewingWebsite={setIsViewingWebsite} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        user={currentUser}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
            user={currentUser} 
            onLogout={handleLogout}
            academicYears={academicYears}
            selectedAcademicYear={selectedAcademicYear}
            setSelectedAcademicYear={setSelectedAcademicYear}
            isViewingWebsite={isViewingWebsite}
            setIsViewingWebsite={setIsViewingWebsite}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;