const mongoose = require("mongoose");
const Task = require("./models/Task");

mongoose.connect("mongodb://localhost:27017/taskmanagementsystem");

const USER_ID = "6969cb1846df91690f229bd0"; 



async function seed() {
  try {
    await Task.deleteMany(); 

    const statuses = ["Pending", "In Progress", "Completed"];
    const tasks = [];

    for (let i = 1; i <= 100; i++) {
      tasks.push({
        title: `Task ${i}`,
        description: `Auto generated task number ${i}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        due_date: new Date(2026, 0, (i % 28) + 1),
        created_by: USER_ID,
      });
    }

    await Task.insertMany(tasks);
    console.log("✅ 100 mixed tasks inserted successfully");

    process.exit();
  } catch (err) {
    console.error("❌ Error seeding tasks:", err);
    process.exit(1);
  }
}

seed();
