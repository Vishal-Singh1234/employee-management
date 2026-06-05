import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AllTask = () => {
  const authData = useContext(AuthContext);
  return (
    <div className="bg-[#1c1c1c] p-5 mt-5 rounded  ">
      <div className="bg-red-400 py-2 px-4 mb-2  flex justify-between rounded">
        <h2 className="w-1/5 ">employees name</h2>
        <h3 className="w-1/5 ">New Task</h3>
        <h5 className="w-1/5 ">active task</h5>
        <h5 className="w-1/5 ">failed task</h5>
        <h5 className="w-1/5 ">complete task</h5>
      </div>
      <div className="">
        {(authData?.employees || []).map((item) => {
          return (
            <div className="border-emerald-400 py-2 px-4 mb-2  flex justify-between rounded">
              <h2 className="w-1/5">{item.name}</h2>
              <h3 className="w-1/5 text-blue-600">{item.taskNumbers.active}</h3>
              <h5 className="w-1/5 text-yellow-400">
                {item.taskNumbers.newTask}
              </h5>
              <h5 className="w-1/5 text-red-600">{item.taskNumbers.failed}</h5>
              <h5 className="w-1/5 text-white">{item.taskNumbers.completed}</h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
