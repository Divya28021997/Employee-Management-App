import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { employeeSchema } from "../schemas/employeeSchema"
import { Dialog } from "@/components/ui/dialog";
import { DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function EditEmployeeModal({ open, setOpen, employee, onUpdate, }) {
    const {
        register,
        watch,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(employeeSchema),
        values: employee,
        defaultValues: {
            skills: [],
        },
    });

    const onSubmit = (data) => {
        onUpdate(data);
        setOpen(false);
    };

    const skillsList = ["Frontend", "Backend"];

    const selectedSkills = watch("skills") || [];

    const isAllSelected = selectedSkills.length === skillsList.length;

    const handleSelectAll = () => {
        if (isAllSelected) {
            setValue("skills", []);
        } else {
            setValue("skills", skillsList);
        }
    }

    if (!employee) return null;

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="bg-slate-900 test-white rounded-xl shadow-2xl p-6 border border-slate-700">
                <DialogHeader>
                    <DialogTitle className="test-xl font-semibold text-blue-400">Edit Employee</DialogTitle>
                </DialogHeader>
                <div className="bg-slate-800 p-4 rounded-lg space-y-3">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Input placeholder="Name"
                            {...register("name")}
                            className="bg-slate-800 border-slate-600 text-white focus:ring-2 focus:re=ing-blue-500 placeholder-gray-400" />
                        <p className="text-red-300 text-sm mt-1">{errors.name?.message}</p>

                        <Input placeholder="Mobile"
                            {...register("mobileNumber")}
                            className="bg-slate-800 border-slate-600 text-white focus:ring-2 focus:re=ing-blue-500 placeholder-gray-400" />
                        <p className="text-red-300 text-sm mt-1">{errors.mobileNumber?.message}</p>

                        <Input
                            type="number"
                            placeholder="Age"
                            {...register("age", { valueAsNumber: true })}
                            className="bg-slate-800 border-slate-600 text-white focus:ring-2 focus:re=ing-blue-500 placeholder-gray-400" />
                        <p className="text-red-300 text-sm mt-1">{errors.age?.message}</p>

                        <div>
                            <p className="text-gray-400">Gender:</p>
                            <label className="flex items-center gap-2 text-gray-200">
                                <input
                                    type="radio"
                                    value="Male"
                                    {...register("gender")}
                                    defaultChecked={employee?.gender === "Male"}
                                    className="accent-blue-500"
                                />
                                Male
                            </label>
                            <label className="flex items-center gap-2 text-gray-200">
                                <input
                                    type="radio"
                                    value="Female"
                                    {...register("gender")}
                                    defaultChecked={employee?.gender === "Female"}
                                    className="accent-blue-500"
                                />
                                Female
                            </label>
                            <label className="flex items-center gap-2 text-gray-200">
                                <input
                                    type="radio"
                                    value="Others"
                                    {...register("gender")}
                                    defaultChecked={employee?.gender === "Others"}
                                    className="accent-blue-500"
                                />
                                Others
                            </label>
                            <p className="text-red-300 text-sm mt-1">{errors.gender?.message}</p>
                        </div>

                        <div>
                            <p className="text-gray-400">Select Skills:</p>
                            <label style={{ display: "block" }} className="flex items-center gap-2 text-gray-200 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isAllSelected}
                                    onChange={handleSelectAll}
                                    className="accent-blue-500" />
                                Select All
                            </label>
                            {skillsList.map((skill) => (
                                <label key={skill} style={{ display: "block" }} className="flex items-center gap-2 text-gray-200">
                                    <input
                                        type="checkbox"
                                        value={skill}
                                        {...register("skills")}
                                        defaultChecked={employee?.skills?.includes(skill)}
                                        className="accent-blue-500" />
                                    {skill}
                                </label>
                            ))}
                            <p className="text-red-300 text-sm mt-1">{errors.skills?.message}</p>
                        </div>
                        <Button
                            type="submit"
                            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white">Update</Button>
                    </form>
                </div>

            </DialogContent>

        </Dialog>
    );
}