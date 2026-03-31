import { Button } from "./ui/button";

export default function EmployeeTable({employees, onDelete, onEdit}){
    return(
        <table border="1" cellPadding="10" style={{width: "100%" }}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Skills</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map((emp, index) => (
                    <tr key={index}>
                        <td>{emp.name}</td>
                        <td>{emp.mobileNumber}</td>
                        <td>{emp.age}</td>
                        <td>{emp.gender}</td>
                        <td>{emp.skills?.join(", ")}</td>

                        <td>
                            <Button className="bg-blue-500 rounded-lg" onClick={() => onEdit(index)}>Edit</Button>
                            <Button
                            variant="destructive"
                            onClick={() => onDelete(index)}
                            style={{ marginLeft: "10px" }}
                            className="bg-red-500" rounded-lg>Delete</Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}