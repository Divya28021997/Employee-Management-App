import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { employeeSchema } from "../schemas/employeeSchema";
import { Label } from "radix-ui";

export default function EmployeeForm({ onAdd }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(employeeSchema),
        defaultValues:{
            skills: [],
        },
    });

    const onSubmit = (data) => {
        onAdd(data);
        reset();
    }

    const skillsList = ["frontend", "backend"];

    const selectedSkills = watch("skills") || [];

    const isAllSelected = selectedSkills.length === skillsList.length;

    const handleSelectAll = () => {
        if(isAllSelected){
            setValue("skills",[]);
        }else{
            setValue("skills",skillsList);
        }
    }

    return (
        <div className="max-w-md mx-auto bg-white shadow-xl rounded-2xl p-6 space-y-4 border">
            <h2 className="text-2xl font-semibold text-gray-800">Add Employee</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                    Name
                    </label>
                    <input placeholder="Enter Name"{...register("name")} className="mt-1"/>
                    <p className="text-red-500 text-sm">{errors.name?.message}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                        Mobile
                        </label>
                        <input placeholder="Enter Mobile"{...register("mobileNumber")} className="mt-1"/>
                        <p className="text-red-500 text-sm">{errors.mobileNumber?.message}</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                        Age
                        </label>
                        <input type="number" placeholder="Enter Age"{...register("age", {valueAsNumber: true})} className="mt-1"/>
                        <p className="text-red-500 text-sm">{errors.age?.message}</p>
                    </div>
                </div>

                <div>
                    <p className="text-sm font-medium">Gender:</p>
                    <div className="flex gap-4 mt-2">
                        {["Male","Female","Others"].map((g)=>(
                            <label
                            key={g}
                            className="flex items-center gap-2 border px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
                                <input type="radio" value={g} {...register("gender")}/>
                                {g}
                            </label>
                        ))}
                    </div>
                    <p className="text-red-500 text-sm">{errors.gender?.message}</p>
                </div>

                <div>
                    <p  className="text-sm font-medium">Skills:</p>
                    <label className="flex items-center gap-2 border px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer">
                        <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={handleSelectAll}
                        className="accent-blue-500"/>
                        Select All
                    </label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                         {skillsList.map((skill) => (
                        <label key={skill} className="flex items-center gap-2 border px-3 py-2 rounded-md cursor-pointer hover:bg-gray-100">
                            <input
                                type="checkbox"
                                value={skill}
                                {...register("skills")} />
                            {skill}
                        </label>
                    ))}
                    </div>
                    <p className="text-red-500 text-sm">{errors.skills?.message}</p>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg" type="submit">Add Employee</button>
            </form>
        </div>

    );
}