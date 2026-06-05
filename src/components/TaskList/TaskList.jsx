import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";

const TaskList = ({ data = [] }) => {
  return (
    <div
      id="tasklist"
      className="h-[55%] overflow-x-auto flex justify-start items-center flex-nowrap py-5 w-full mt-10"
    >
      {data.map((item, index) => {
        if (item.active) {
          return <AcceptTask key={index} data={item} />;
        }

        if (item.newTask) {
          return <NewTask key={index} data={item} />;
        }

        if (item.completed) {
          return <CompleteTask key={index} data={item} />;
        }

        if (item.failed) {
          return <FailedTask key={index} data={item} />;
        }

        return null;
      })}
    </div>
  );
};

export default TaskList;
