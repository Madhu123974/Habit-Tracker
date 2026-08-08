function generateId() {

    return Date.now().toString() +
        Math.random().toString(36).substring(2, 8);
}


function getToday() {

    const date = new Date();

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function createHabit(
    name,
    category,
    priority,
    icon
) {

    const habits = getHabits();

    const habit = {

        id: generateId(),

        name: name.trim(),

        category,

        priority,

        icon,

        createdAt: new Date().toISOString(),

        completions: []

    };

    habits.push(habit);

    saveHabits(habits);

    return habit;
}


function updateHabit(
    id,
    name,
    category,
    priority,
    icon
) {

    const habits = getHabits();

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return false;
    }

    habit.name = name.trim();

    habit.category = category;

    habit.priority = priority;

    habit.icon = icon;

    saveHabits(habits);

    return true;
}


function deleteHabit(id) {

    const habits = getHabits();

    const updatedHabits = habits.filter(
        habit => habit.id !== id
    );

    saveHabits(updatedHabits);
}


function getHabitById(id) {

    const habits = getHabits();

    return habits.find(
        habit => habit.id === id
    );
}


function isHabitCompletedToday(habit) {

    const today = getToday();

    return habit.completions.includes(today);
}


function toggleHabitCompletion(id) {

    const habits = getHabits();

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return;
    }

    const today = getToday();

    const index = habit.completions.indexOf(today);

    if (index === -1) {

        habit.completions.push(today);

    } else {

        habit.completions.splice(index, 1);

    }

    saveHabits(habits);
}


function calculateStreak(habit) {

    if (!habit.completions.length) {
        return 0;
    }

    const completionDates = [
        ...new Set(habit.completions)
    ]
    .sort()
    .reverse();

    let streak = 0;

    let currentDate = new Date();

    for (const dateString of completionDates) {

        const expectedDate =
            currentDate.toISOString().split("T")[0];

        if (dateString === expectedDate) {

            streak++;

            currentDate.setDate(
                currentDate.getDate() - 1
            );

        } else {

            break;
        }
    }

    return streak;
}


function calculateBestStreak(habit) {

    if (!habit.completions.length) {
        return 0;
    }

    const dates = [
        ...new Set(habit.completions)
    ].sort();

    let best = 1;

    let current = 1;

    for (let i = 1; i < dates.length; i++) {

        const previous = new Date(
            dates[i - 1]
        );

        const currentDate = new Date(
            dates[i]
        );

        const difference =
            (currentDate - previous) /
            (1000 * 60 * 60 * 24);

        if (difference === 1) {

            current++;

            best = Math.max(
                best,
                current
            );

        } else {

            current = 1;
        }
    }

    return best;
}


function getTodayProgress() {

    const habits = getHabits();

    if (!habits.length) {
        return 0;
    }

    const completed = habits.filter(
        habit => isHabitCompletedToday(habit)
    ).length;

    return Math.round(
        (completed / habits.length) * 100
    );
}


function getTotalCompletions() {

    const habits = getHabits();

    return habits.reduce(
        (total, habit) =>
            total + habit.completions.length,
        0
    );
}


function getWeeklyData() {

    const habits = getHabits();

    const result = [];

    const today = new Date();

    for (let i = 6; i >= 0; i--) {

        const date = new Date(today);

        date.setDate(
            today.getDate() - i
        );

        const dateString =
            date.toISOString().split("T")[0];

        const completed = habits.filter(
            habit =>
                habit.completions.includes(dateString)
        ).length;

        result.push({
            date: dateString,
            completed
        });
    }

    return result;
}