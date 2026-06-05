localStorage.clear();
export const employees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "employee1@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Update Client Report",
        taskDescription:
          "Prepare and update the monthly client performance report.",
        taskDate: "2026-05-23",
        category: "Reports",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve login authentication issue on dashboard.",
        taskDate: "2026-05-20",
        category: "Development",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend weekly project discussion meeting.",
        taskDate: "2026-05-24",
        category: "Meetings",
      },
    ],
  },

  {
    id: 2,
    name: "Priya Verma",
    email: "employee2@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Homepage",
        taskDescription: "Create a responsive homepage UI design.",
        taskDate: "2026-05-25",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Database Backup",
        taskDescription: "Take weekly backup of production database.",
        taskDate: "2026-05-21",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Testing",
        taskDescription: "Test payment API integration.",
        taskDate: "2026-05-18",
        category: "Testing",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Wireframes",
        taskDescription: "Prepare wireframes for mobile application.",
        taskDate: "2026-05-27",
        category: "UI/UX",
      },
    ],
  },

  {
    id: 3,
    name: "Amit Singh",
    email: "employee3@example.com",
    password: "123",

    taskNumbers: {
      active: 3,
      newTask: 2,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Content Writing",
        taskDescription: "Write blog content for company website.",
        taskDate: "2026-05-26",
        category: "Marketing",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "SEO Optimization",
        taskDescription: "Optimize landing page SEO score.",
        taskDate: "2026-05-19",
        category: "SEO",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Campaign",
        taskDescription: "Launch promotional email campaign.",
        taskDate: "2026-05-17",
        category: "Marketing",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Social Media Post",
        taskDescription: "Schedule Instagram and LinkedIn posts.",
        taskDate: "2026-05-28",
        category: "Social Media",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Keyword Research",
        taskDescription: "Research trending keywords for blog articles.",
        taskDate: "2026-05-29",
        category: "SEO",
      },
    ],
  },

  {
    id: 4,
    name: "Sneha Kapoor",
    email: "employee4@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Server Maintenance",
        taskDescription: "Perform scheduled server maintenance.",
        taskDate: "2026-05-30",
        category: "IT",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Install Software",
        taskDescription: "Install required tools on office systems.",
        taskDate: "2026-05-15",
        category: "Support",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Network Check",
        taskDescription: "Inspect and troubleshoot office network.",
        taskDate: "2026-05-23",
        category: "Networking",
      },
    ],
  },

  {
    id: 5,
    name: "Vikram Mehta",
    email: "employee5@example.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Customer Follow-up",
        taskDescription: "Call customers for service feedback.",
        taskDate: "2026-05-24",
        category: "Support",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Prepare Invoice",
        taskDescription: "Generate invoices for completed orders.",
        taskDate: "2026-05-22",
        category: "Finance",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Payment Collection",
        taskDescription: "Follow up pending client payments.",
        taskDate: "2026-05-16",
        category: "Accounts",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Inventory Check",
        taskDescription: "Verify stock inventory and update records.",
        taskDate: "2026-05-27",
        category: "Inventory",
      },
    ],
  },
];
export const admin = [
  {
    id: 100,
    email: "admin@example.com",
    password: "123",
  },
];
export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};
export const getLocalStorage = () => {
  let employees = JSON.parse(localStorage.getItem("employees"));
  let admin = JSON.parse(localStorage.getItem("admin"));
  if (!employees || !admin) {
    setLocalStorage();
    employees = JSON.parse(localStorage.getItem("employees"));
    admin = JSON.parse(localStorage.getItem("admin"));
  }
  return { employees, admin };
};
