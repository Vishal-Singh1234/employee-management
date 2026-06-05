const TaskListNumbers = ({ data }) => {
  return (
    <div className="flexmt-10 justify-between gap-5 w-screen">
      <div className="rounded-xl w[45%] px-9 py-6 bg-red-400 ">
        <h2 className="text-3xl font-semibold">
          {data?.taskNumbers?.newTask ?? 0}
        </h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>
      <div className="rounded-xl w[45%] px-9 py-6 bg-pink-400 ">
        <h2 className="text-3xl font-semibold">
          {data?.taskNumbers?.completed ?? 0}
        </h2>
        <h3 className="text-xl font-medium">Complete Task</h3>
      </div>
      <div className="rounded-xl w[45%] px-9 py-6 bg-green-400 ">
        <h2 className="text-3xl font-semibold">
          {data?.taskNumbers?.active ?? 0}
        </h2>
        <h3 className="text-xl font-medium">Accept Task</h3>
      </div>
      <div className="rounded-xl w[45%] px-9 py-6 bg-blue-400 ">
        <h2 className="text-3xl font-semibold">
          {data?.taskNumbers?.failed ?? 0}
        </h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
