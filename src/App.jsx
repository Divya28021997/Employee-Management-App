import { useEffect, useState } from "react"
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import EditEmployeeModal from "./components/EditEmployeeModal";
import { Toaster, toast } from "sonner";
import axios from 'axios';

function App() {
  const [employees, setEmployees] = useState(()=>{
     const stored = localStorage.getItem("employees");
     return stored ? JSON.parse(stored) : [];
  });
  const [editIndex, setEditIndex] = useState(null);
  const [open, setOpen] = useState(false);

  // useEffect(()=>{
  //   const stored = localStorage.getItem("employees");
  //   console.log("Loaded:",stored);
  //   if(stored){
  //     setEmployees(JSON.parse(stored));
  //   }
  // },[]);

  useEffect(()=>{
    console.log("Saving:",employees);
    localStorage.setItem("employees",JSON.stringify(employees));
  },[employees]);

  const addEmployees = (emp) => {
    setEmployees((prev) => [...prev,emp]);
    toast.success(`${emp.name} added successfully!`)
  };

  const deleteEmployees = (index) => {
   // const updated = employees.filter((_, i) => i!==index);
    const name = employees[index]?.name;
    setEmployees((prev) => prev.filter((_, i) => i!==index));
    toast.error(`${name} deleted!`)
  }

  const handleEdit = (index) => {
    setEditIndex(index);
    setOpen(true);
  }

  const updateEmployee = (updatedData) => {
    setEmployees((prev)=>{
      const updated = [...prev];
      updated[editIndex] = updatedData;
      return updated;
    })
    toast.info(`${updatedData.name} updated!`)
  };

  // Fetch Employeees:
  const fetchEmployees = async () => {
  const res = await axios.get("http://localhost:3000/employees");
  console.log('response from server =>:', res);  
  return res.data;
};

useEffect(()=> {
  fetchEmployees()
}, [])

  return (
      <div style={{ padding: "20px"}}>
        <h1>Employee Management App</h1>

        <EmployeeForm onAdd={addEmployees}></EmployeeForm>
        <EmployeeTable
        employees={employees}
        onDelete={deleteEmployees}
        onEdit={handleEdit}/>
        <EditEmployeeModal
        open={open}
        setOpen={setOpen}
        employee={employees[editIndex]}
        onUpdate={updateEmployee}/>
        <Toaster position="top-right"/>
      </div>
  )
}

export default App
