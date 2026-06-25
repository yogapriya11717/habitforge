let habits =
JSON.parse(localStorage.getItem("habits")) || [];

let dailyGoal =
Number(localStorage.getItem("dailyGoal")) || 0;

let chart = null;

/* SAVE */

function saveHabits() {
    localStorage.setItem(
        "habits",
        JSON.stringify(habits)
    );
}

/* ADD HABIT */

function addHabit() {

    const input =
    document.getElementById("habitInput");

    const habit =
    input.value.trim();

    if (habit === "") {
        alert("Please enter a habit!");
        return;
    }

    habits.push({
        text: habit,
        completed: false
    });

    input.value = "";

    saveHabits();

    renderHabits();
}

/* RENDER */

function renderHabits() {

    const list =
    document.getElementById("habitList");

    list.innerHTML = "";

    habits.forEach((habit,index)=>{

        const li =
        document.createElement("li");

        li.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px">

            <input
            type="checkbox"
            ${habit.completed ? "checked" : ""}
            onclick="toggleHabit(${index})">

            <span class="${habit.completed ? "completed" : ""}">
                ${habit.text}
            </span>

        </div>

        <button
        class="delete-btn"
        onclick="deleteHabit(${index})">
            Delete
        </button>
        `;

        list.appendChild(li);

    });

    updateProgress();
    updateCompletedToday();
    updateAnalytics();
    updateGoal();
    updateChart();
    showCheerMessage();
}

/* TOGGLE */

function toggleHabit(index){

    habits[index].completed =
    !habits[index].completed;

    saveHabits();

    renderHabits();
}

/* DELETE */

function deleteHabit(index){

    habits.splice(index,1);

    saveHabits();

    renderHabits();
}

/* CLEAR ALL */

function clearAllHabits(){

    if(
        !confirm(
            "Delete all habits?"
        )
    ){
        return;
    }

    habits = [];

    saveHabits();

    renderHabits();
}

/* PROGRESS */

function updateProgress(){

    const total =
    habits.length;

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    const percent =
    total === 0
    ? 0
    : Math.round(
        (completed / total) * 100
    );

    document.getElementById(
        "progressPercent"
    ).innerText =
    percent + "%";

    document.getElementById(
        "progressText"
    ).innerText =
    `${completed} of ${total} habits completed`;

    document.getElementById(
        "progressFill"
    ).style.width =
    percent + "%";
}

/* COMPLETED TODAY */

function updateCompletedToday(){

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    document.getElementById(
        "completedToday"
    ).innerText =
    completed;
}

/* ANALYTICS */

function updateAnalytics(){

    const total =
    habits.length;

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    const pending =
    total - completed;

    document.getElementById(
        "totalHabits"
    ).innerText =
    total;

    document.getElementById(
        "completedHabits"
    ).innerText =
    completed;

    document.getElementById(
        "pendingHabits"
    ).innerText =
    pending;
}

/* GOALS */

function saveGoal(){

    const goal =
    document.getElementById(
        "goalInput"
    ).value;

    dailyGoal =
    Number(goal);

    localStorage.setItem(
        "dailyGoal",
        dailyGoal
    );

    updateGoal();
}

function updateGoal(){

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    const status =
    document.getElementById(
        "goalStatus"
    );

    if(dailyGoal === 0){

        status.innerText =
        "Goal not set";

        return;
    }

    status.innerText =
    `${completed}/${dailyGoal} completed`;

    if(
        completed >= dailyGoal
    ){

        status.innerText +=
        " 🎉 Goal Achieved!";
    }
}

/* CHART */

function updateChart(){

    const canvas =
    document.getElementById(
        "habitChart"
    );

    if(!canvas) return;

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    const pending =
    habits.length - completed;

    if(chart){
        chart.destroy();
    }

    chart = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [
                "Completed",
                "Pending"
            ],

            datasets: [{

                data: [
                    completed,
                    pending
                ]

            }]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });
}

/* CHEER MESSAGE */

function showCheerMessage(){

    const cheer =
    document.getElementById(
        "cheerMessage"
    );

    const total =
    habits.length;

    const completed =
    habits.filter(
        habit => habit.completed
    ).length;

    if(
        total > 0 &&
        completed === total
    ){

        cheer.innerText =
        "🎉 Amazing! You completed all habits today!";

        setTimeout(()=>{

            cheer.innerText = "";

        },20000);

    }else{

        cheer.innerText = "";
    }
}

/* DATE */

function updateDate(){

    const today =
    new Date();

    document.getElementById(
        "currentDate"
    ).innerText =
    today.toLocaleDateString(
        "en-IN",
        {
            day:"numeric",
            month:"short",
            year:"numeric"
        }
    );
}

/* DARK MODE */

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

    const isDark =
    document.body.classList.contains(
        "dark-mode"
    );

    localStorage.setItem(
        "darkMode",
        isDark
    );

    document.getElementById(
        "darkModeBtn"
    ).innerText =
    isDark
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
}

/* LOAD DARK MODE */

if(
    localStorage.getItem(
        "darkMode"
    ) === "true"
){

    document.body.classList.add(
        "dark-mode"
    );

    window.addEventListener(
        "load",
        ()=>{

            const btn =
            document.getElementById(
                "darkModeBtn"
            );

            if(btn){
                btn.innerText =
                "☀️ Light Mode";
            }

        }
    );
}

/* START APP */

renderHabits();
updateDate();
updateGoal();
updateChart();