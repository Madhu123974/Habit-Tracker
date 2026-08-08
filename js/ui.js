let currentFilter = "all";

let selectedIcon = "fa-droplet";


const motivations = [

    "Every completed habit is a vote for the person you want to become.",

    "Consistency is more powerful than motivation.",

    "Small progress every day creates extraordinary results.",

    "Your future self will thank you for today's discipline.",

    "One day at a time. One habit at a time.",

    "You don't need to be perfect. Just keep going."
];


function formatDate() {

    const date = new Date();

    return date.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric"
        }
    );
}


function updateHeader() {

    const dateElement =
        document.getElementById("currentDate");

    const titleElement =
        document.getElementById("pageTitle");

    const hour =
        new Date().getHours();

    let greeting = "Good evening! 👋";

    if (hour < 12) {
        greeting = "Good morning! 👋";
    } else if (hour < 18) {
        greeting = "Good afternoon! 👋";
    }

    dateElement.textContent = formatDate();

    titleElement.textContent = greeting;
}


function renderDashboard() {

    const habits = getHabits();

    const completedToday =
        habits.filter(
            habit =>
                isHabitCompletedToday(habit)
        ).length;

    const progress =
        getTodayProgress();

    const bestStreak =
        habits.length
            ? Math.max(
                ...habits.map(
                    calculateBestStreak
                )
            )
            : 0;


    document.getElementById(
        "totalHabits"
    ).textContent = habits.length;


    document.getElementById(
        "completedHabits"
    ).textContent = completedToday;


    document.getElementById(
        "bestStreak"
    ).textContent =
        `${bestStreak} day${bestStreak !== 1 ? "s" : ""}`;


    document.getElementById(
        "progressText"
    ).textContent = `${progress}%`;


    document.getElementById(
        "ringPercentage"
    ).textContent = `${progress}%`;


    updateProgressRing(progress);

    renderTodayHabits();

    renderWeeklyChart();

    updateMotivation();
}


function updateProgressRing(progress) {

    const circle =
        document.getElementById(
            "progressCircle"
        );

    const radius = 68;

    const circumference =
        2 * Math.PI * radius;

    circle.style.strokeDasharray =
        circumference;

    const offset =
        circumference -
        (progress / 100) * circumference;

    circle.style.strokeDashoffset =
        offset;
}


function renderTodayHabits() {

    const habits = getHabits();

    const container =
        document.getElementById(
            "todayHabitList"
        );

    const empty =
        document.getElementById(
            "emptyToday"
        );


    if (!habits.length) {

        container.innerHTML = "";

        empty.style.display = "flex";

        return;
    }


    empty.style.display = "none";


    container.innerHTML =
        habits.map(
            habit => createHabitRow(habit)
        ).join("");


    attachHabitEvents();
}


function createHabitRow(habit) {

    const completed =
        isHabitCompletedToday(habit);

    return `

        <div
            class="habit-row ${completed ? "completed" : ""}"
            data-id="${habit.id}"
        >

            <button
                class="complete-button"
                data-action="complete"
                title="Mark complete"
            >

                <i class="fa-solid fa-check"></i>

            </button>


            <div class="habit-icon">
                <i class="fa-solid ${habit.icon}"></i>
            </div>


            <div class="habit-details">

                <strong>
                    ${escapeHtml(habit.name)}
                </strong>

                <span>
                    ${escapeHtml(habit.category)}
                    ·
                    ${calculateStreak(habit)} day streak
                </span>

            </div>


            <span
                class="priority ${habit.priority.toLowerCase()}"
            >
                ${habit.priority}
            </span>


            <div class="habit-menu">

                <button
                    class="mini-action"
                    data-action="edit"
                    title="Edit"
                >
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                    class="mini-action danger"
                    data-action="delete"
                    title="Delete"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>
    `;
}


function renderAllHabits() {

    const habits = getHabits();

    const container =
        document.getElementById(
            "allHabitsGrid"
        );


    const searchValue =
        document.getElementById(
            "searchInput"
        ).value.toLowerCase().trim();


    let filtered = habits.filter(
        habit =>
            habit.name
                .toLowerCase()
                .includes(searchValue) ||
            habit.category
                .toLowerCase()
                .includes(searchValue)
    );


    if (currentFilter === "completed") {

        filtered = filtered.filter(
            habit =>
                isHabitCompletedToday(habit)
        );

    } else if (currentFilter === "pending") {

        filtered = filtered.filter(
            habit =>
                !isHabitCompletedToday(habit)
        );
    }


    if (!filtered.length) {

        container.innerHTML = `

            <div class="empty-habits">

                <div class="empty-icon">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>

                <h3>No habits found</h3>

                <p>
                    Try changing your search or filter.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        filtered.map(
            habit => createHabitCard(habit)
        ).join("");


    attachHabitEvents();
}


function createHabitCard(habit) {

    const completed =
        isHabitCompletedToday(habit);

    const streak =
        calculateStreak(habit);

    return `

        <div class="habit-card ${completed ? "completed" : ""}">

            <div class="habit-card-top">

                <div class="large-habit-icon">
                    <i class="fa-solid ${habit.icon}"></i>
                </div>

                <div class="card-actions">

                    <button
                        class="mini-action"
                        data-action="edit"
                        data-id="${habit.id}"
                    >
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button
                        class="mini-action danger"
                        data-action="delete"
                        data-id="${habit.id}"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>


            <div class="habit-card-content">

                <span class="category-tag">
                    ${escapeHtml(habit.category)}
                </span>

                <h3>
                    ${escapeHtml(habit.name)}
                </h3>

                <div class="habit-meta">

                    <span>
                        <i class="fa-solid fa-fire"></i>
                        ${streak} day streak
                    </span>

                    <span>
                        ${habit.completions.length}
                        completions
                    </span>

                </div>

            </div>


            <button
                class="card-complete-btn"
                data-action="complete"
                data-id="${habit.id}"
            >

                <i class="fa-solid fa-check"></i>

                ${
                    completed
                        ? "Completed Today"
                        : "Complete Today"
                }

            </button>

        </div>
    `;
}


function attachHabitEvents() {

    document
        .querySelectorAll(
            "[data-action]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                handleHabitAction
            );

        });
}


function handleHabitAction(event) {

    const button =
        event.currentTarget;

    const action =
        button.dataset.action;

    const habitElement =
        button.closest(
            "[data-id]"
        );

    const id =
        button.dataset.id ||
        habitElement?.dataset.id;


    if (action === "complete") {

        toggleHabitCompletion(id);

        renderAll();

        const habit =
            getHabitById(id);

        if (
            habit &&
            isHabitCompletedToday(habit)
        ) {

            showToast(
                "Habit completed!",
                "Great job! Keep the streak alive."
            );

        } else {

            showToast(
                "Habit updated",
                "Habit marked as incomplete."
            );
        }

    }


    if (action === "edit") {

        openEditModal(id);

    }


    if (action === "delete") {

        const habit =
            getHabitById(id);

        if (!habit) {
            return;
        }

        const confirmed =
            confirm(
                `Delete "${habit.name}"?`
            );

        if (confirmed) {

            deleteHabit(id);

            renderAll();

            showToast(
                "Habit deleted",
                "The habit has been removed."
            );
        }
    }
}


function openModal() {

    document
        .getElementById("habitModal")
        .classList.add("show");

    document
        .getElementById("habitName")
        .focus();
}


function closeModal() {

    document
        .getElementById("habitModal")
        .classList.remove("show");

    document
        .getElementById("habitForm")
        .reset();

    document
        .getElementById("habitId")
        .value = "";

    selectedIcon = "fa-droplet";

    document
        .querySelectorAll(".icon-option")
        .forEach(
            button =>
                button.classList.remove("selected")
        );

    document
        .querySelector(".icon-option")
        ?.classList.add("selected");

    document
        .getElementById("modalTitle")
        .textContent =
        "Create New Habit";
}


function openEditModal(id) {

    const habit =
        getHabitById(id);

    if (!habit) {
        return;
    }

    document
        .getElementById("modalTitle")
        .textContent =
        "Edit Habit";

    document
        .getElementById("habitId")
        .value = habit.id;

    document
        .getElementById("habitName")
        .value = habit.name;

    document
        .getElementById("habitCategory")
        .value = habit.category;

    document
        .getElementById("habitPriority")
        .value = habit.priority;


    selectedIcon = habit.icon;


    document
        .querySelectorAll(".icon-option")
        .forEach(button => {

            button.classList.toggle(
                "selected",
                button.dataset.icon === habit.icon
            );

        });


    openModal();
}


function handleFormSubmit(event) {

    event.preventDefault();


    const id =
        document.getElementById(
            "habitId"
        ).value;


    const name =
        document.getElementById(
            "habitName"
        ).value.trim();


    const category =
        document.getElementById(
            "habitCategory"
        ).value;


    const priority =
        document.getElementById(
            "habitPriority"
        ).value;


    if (!name) {

        showToast(
            "Missing information",
            "Please enter a habit name."
        );

        return;
    }


    if (id) {

        updateHabit(
            id,
            name,
            category,
            priority,
            selectedIcon
        );

        showToast(
            "Habit updated",
            "Your habit has been updated."
        );

    } else {

        createHabit(
            name,
            category,
            priority,
            selectedIcon
        );

        showToast(
            "Habit created",
            "Your new habit is ready."
        );
    }


    closeModal();

    renderAll();
}


function updateMotivation() {

    const index =
        Math.floor(
            Math.random() *
            motivations.length
        );

    document
        .getElementById(
            "motivationText"
        )
        .textContent =
        motivations[index];
}


function renderWeeklyChart() {

    const data =
        getWeeklyData();

    const container =
        document.getElementById(
            "weeklyChart"
        );


    const max =
        Math.max(
            ...data.map(
                item => item.completed
            ),
            1
        );


    container.innerHTML =
        data.map(item => {

            const date =
                new Date(
                    `${item.date}T00:00:00`
                );

            const day =
                date.toLocaleDateString(
                    "en-US",
                    {
                        weekday: "short"
                    }
                );


            const height =
                Math.max(
                    (item.completed / max) * 100,
                    item.completed ? 10 : 3
                );


            const today =
                item.date === getToday();


            return `

                <div class="chart-column">

                    <div class="chart-count">
                        ${item.completed}
                    </div>

                    <div class="bar-wrapper">

                        <div
                            class="chart-bar ${today ? "today" : ""}"
                            style="height:${height}%"
                        ></div>

                    </div>

                    <span class="${today ? "today-label" : ""}">
                        ${day}
                    </span>

                </div>

            `;

        }).join("");
}


function renderAnalytics() {

    const habits = getHabits();

    const total =
        getTotalCompletions();


    const weekly =
        getWeeklyData();


    const totalPossible =
        habits.length * 7;


    const average =
        totalPossible
            ? Math.round(
                (weekly.reduce(
                    (sum, item) =>
                        sum + item.completed,
                    0
                ) / totalPossible) * 100
            )
            : 0;


    const best =
        habits.length
            ? Math.max(
                ...habits.map(
                    calculateBestStreak
                )
            )
            : 0;


    document.getElementById(
        "totalCompletions"
    ).textContent = total;


    document.getElementById(
        "averageCompletion"
    ).textContent =
        `${average}%`;


    document.getElementById(
        "analyticsBestStreak"
    ).textContent =
        `${best} day${best !== 1 ? "s" : ""}`;


    const topHabits =
        [...habits]
            .sort(
                (a, b) =>
                    b.completions.length -
                    a.completions.length
            )
            .slice(0, 5);


    const container =
        document.getElementById(
            "topHabits"
        );


    if (!topHabits.length) {

        container.innerHTML = `
            <p class="muted-text">
                Create habits to see analytics.
            </p>
        `;

        return;
    }


    container.innerHTML =
        topHabits.map(
            (habit, index) => `

                <div class="top-habit">

                    <span class="rank">
                        ${index + 1}
                    </span>

                    <div class="top-habit-icon">
                        <i class="fa-solid ${habit.icon}"></i>
                    </div>

                    <div class="top-habit-info">

                        <strong>
                            ${escapeHtml(habit.name)}
                        </strong>

                        <span>
                            ${habit.completions.length}
                            completions
                        </span>

                    </div>

                    <span class="top-streak">
                        ${calculateStreak(habit)}
                        🔥
                    </span>

                </div>

            `
        ).join("");
}


function showToast(
    title,
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    document.getElementById(
        "toastTitle"
    ).textContent = title;

    document.getElementById(
        "toastMessage"
    ).textContent = message;


    toast.classList.add("show");


    setTimeout(
        () => {
            toast.classList.remove("show");
        },
        3000
    );
}


function escapeHtml(value) {

    const div =
        document.createElement("div");

    div.textContent = value;

    return div.innerHTML;
}


function renderAll() {

    renderDashboard();

    renderAllHabits();

    renderAnalytics();
}