import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Componets/Home';
import CompanyLogin from './Pages/CompanyLogin';
import CompanyDashboard from './Pages/CompanyDashboard';
import EmployeeLogin from './Pages/EmployeeLogin';
import EmployeeDashboard from './Pages/EmployeeDashboard';
import CompanyRegister from './Pages/CompanyRegister';
import ProtectedRoute from './Componets/ProtectedRoute';
import Employee from './Pages/Employee';
import TaskPage from './Pages/TaskPage';
import AddEmployee from './Pages/AddEmployee';
import CreateTask from './Componets/CreateTask';
import ViewTaskComments from './Componets/ViewTaskComments';
import ViewTask from './Pages/ViewTask';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/company-register' element={<CompanyRegister />} />
        <Route path='/company-login' element={<CompanyLogin />} />

        <Route path='/company-dashboard'
         element={
          <ProtectedRoute>
         <CompanyDashboard/>
          </ProtectedRoute>
         }
         />



        <Route path='/employee-login' element={<EmployeeLogin/>}/>
        <Route path='/employee-dashboard' element={<EmployeeDashboard/>}/>
        <Route path='/company/employees' element={<Employee/>} />
        <Route path='/company/tasks' element={<TaskPage/>} />
        <Route path='/company/employees/new' element={<AddEmployee/>}/>
        {/* <Route path="/employee-login" element={<EmployeeLogin />} /> */}
        <Route  path='/dashboard/create-task'  element={<CreateTask/>}/>
        {/* <Route path='/company/comments' element={<ViewTaskComments/>} /> */}
        <Route path="/company/comments" element={<ViewTask />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
