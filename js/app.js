// ================= INITIALIZATION =================

let currentMonth = new Date();
let selectedDays = [];


const achievementDefinitions = [
    {
        id: "first_habit",
        name: "First Step",
        description: "Create your first habit",
        icon: "fa-seedling",
        points: 10
    },
    {
        id: "week_streak",
        name: "Week Warrior",
        description: "Maintain a 7-day streak",
        icon: "fa-fire",
        points: 50
    },
    {
        id: "month_streak",
        name: "Monthly Master",
        description: "Maintain a 30-day streak",
        icon: "fa-fire-flame-curved",
        points: 100
    },
    {
        id: "five_habits",
        name: "Habit Builder",
        description: "Create 5 habits",
        icon: "fa-layer-group",
        points: 25
    },
    {
        id: "ten_habits",
        name: "Habit Enthusiast",
        description: "Create 10 habits",
        icon: "fa-layer-group",
        points: 50
    },
    {
        id: "perfect_day",
        name: "Perfect Day",
        description: "Complete all habits in a day",
        icon: "fa-star",
        points: 30
    },
    {
        id: "hundred_completions",
        name: "Century Club",
        description: "Complete 100 habits total",
        icon: "fa-medal",
        points: 75
    },
    {
        id: "note_taker",
        name: "Note Taker",
        description: "Create your first note",
        icon: "fa-note-sticky",
        points: 15
    },
    {
        id: "reminder_setter",
        name: "Reminder Setter",
        description: "Set your first reminder",
        icon: "fa-bell",
        points: 15
    },
    {
        id: "early_bird",
        name: "Early Bird",
        description: "Complete a habit before 8 AM",
        icon: "fa-sun",
        points: 20
    }
];


const exampleHabits = [
    {
        name: "Drink Water",
        category: "Health",
        priority: "High",
        icon: "fa-droplet"
    },
    {
        name: "Study",
        category: "Learning",
        priority: "High",
        icon: "fa-book"
    },
    {
        name: "Exercise",
        category: "Fitness",
        priority: "High",
        icon: "fa-dumbbell"
    },
    {
        name: "Meditation",
        category: "Mindfulness",
        priority: "Medium",
        icon: "fa-spa"
    },
    {
        name: "Reading",
        category: "Learning",
        priority: "Medium",
        icon: "fa-book-open"
    },
    {
        name: "Sleep on Time",
        category: "Health",
        priority: "High",
        icon: "fa-bed"
    },
    {
        name: "Healthy Food",
        category: "Health",
        priority: "Medium",
        icon: "fa-apple-whole"
    }
];


// ================= INIT APP =================

document.addEventListener("DOMContentLoaded", () => {
    
    initializeApp();
    
    setupEventListeners();
    
    renderAll();
    
    checkAchievements();
});


function initializeApp() {
    
    loadProfile();
    
    initializeExampleHabits();
}


function initializeExampleHabits() {
    
    const habits = getHabits();
    
    if (habits.length === 0) {
        
        exampleHabits.forEach(habit => {
            createHabit(
                habit.name,
                habit.category,
                habit.priority,
                habit.icon
            );
        });
        
        showToast(
            "Welcome!",
            "Example habits have been added to get you started."
        );
    }
}


// ================= EVENT LISTENERS =================

function setupEventListeners() {
    
    // Navigation
    
    document.querySelectorAll(".nav-item[data-section]").forEach(item => {
        
        item.addEventListener("click", handleNavigation);
    });
    
    
    // Mobile menu
    
    document.getElementById("mobileMenu").addEventListener("click", toggleSidebar);
    
    
    
    
    // Habit modal
    
    document.getElementById("addHabitBtn").addEventListener("click", openModal);
    
    document.getElementById("addHabitHeroBtn").addEventListener("click", openModal);
    
    document.getElementById("emptyAddBtn").addEventListener("click", openModal);
    
    document.getElementById("closeModal").addEventListener("click", closeModal);
    
    document.getElementById("cancelModal").addEventListener("click", closeModal);
    
    document.getElementById("habitForm").addEventListener("submit", handleFormSubmit);
    
    
    // Icon picker
    
    document.querySelectorAll(".icon-option").forEach(option => {
        
        option.addEventListener("click", () => {
            
            document.querySelectorAll(".icon-option").forEach(o => 
                o.classList.remove("selected")
            );
            
            option.classList.add("selected");
            
            selectedIcon = option.dataset.icon;
        });
    });
    
    
    // Search and filter
    
    document.getElementById("searchInput").addEventListener("input", renderAllHabits);
    
    document.querySelectorAll(".filter-btn").forEach(btn => {
        
        btn.addEventListener("click", () => {
            
            document.querySelectorAll(".filter-btn").forEach(b => 
                b.classList.remove("active")
            );
            
            btn.classList.add("active");
            
            currentFilter = btn.dataset.filter;
            
            renderAllHabits();
        });
    });
    
    
    // Calendar navigation
    
    document.getElementById("prevMonth").addEventListener("click", () => {
        
        currentMonth.setMonth(currentMonth.getMonth() - 1);
        
        renderCalendar();
    });
    
    document.getElementById("nextMonth").addEventListener("click", () => {
        
        currentMonth.setMonth(currentMonth.getMonth() + 1);
        
        renderCalendar();
    });
    
    
    // Reminder modal
    
    document.getElementById("addReminderBtn").addEventListener("click", openReminderModal);
    
    document.getElementById("closeReminderModal").addEventListener("click", closeReminderModal);
    
    document.getElementById("cancelReminderModal").addEventListener("click", closeReminderModal);
    
    document.getElementById("reminderForm").addEventListener("submit", handleReminderSubmit);
    
    
    // Note modal
    
    document.getElementById("addNoteBtn").addEventListener("click", openNoteModal);
    
    document.getElementById("closeNoteModal").addEventListener("click", closeNoteModal);
    
    document.getElementById("cancelNoteModal").addEventListener("click", closeNoteModal);
    
    document.getElementById("noteForm").addEventListener("submit", handleNoteSubmit);
    
    
    // Profile form
    
    document.getElementById("profileForm").addEventListener("submit", handleProfileSubmit);
    
    
    // Theme options
    
    document.querySelectorAll(".theme-option").forEach(option => {
        
        option.addEventListener("click", () => {
            
            const theme = option.dataset.theme;
            
            setTheme(theme);
        });
    });
    
    
    // Data management
    
    document.getElementById("exportData").addEventListener("click", exportData);
    
    document.getElementById("clearData").addEventListener("click", clearAllData);
}


// ================= NAVIGATION =================

function handleNavigation(event) {
    
    const section = event.currentTarget.dataset.section;
    
    document.querySelectorAll(".nav-item").forEach(item => 
        item.classList.remove("active")
    );
    
    event.currentTarget.classList.add("active");
    
    document.querySelectorAll(".page-section").forEach(sec => 
        sec.classList.remove("active")
    );
    
    document.getElementById(`${section}Section`).classList.add("active");
    
    // Render section-specific content
    
    if (section === "calendar") {
        renderCalendar();
    } else if (section === "reminders") {
        renderReminders();
    } else if (section === "achievements") {
        renderAchievements();
    } else if (section === "notes") {
        renderNotes();
    } else if (section === "settings") {
        renderSettings();
    }
    
    // Close mobile sidebar
    
    document.getElementById("sidebar").classList.remove("open");
}


function toggleSidebar() {
    
    document.getElementById("sidebar").classList.toggle("open");
}


// ================= CALENDAR =================

function renderCalendar() {
    
    const grid = document.getElementById("calendarGrid");
    
    const monthLabel = document.getElementById("currentMonth");
    
    const year = currentMonth.getFullYear();
    
    const month = currentMonth.getMonth();
    
    monthLabel.textContent = currentMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });
    
    const firstDay = new Date(year, month, 1);
    
    const lastDay = new Date(year, month + 1, 0);
    
    const startDay = firstDay.getDay();
    
    const totalDays = lastDay.getDate();
    
    const habits = getHabits();
    
    let html = "";
    
    // Day headers
    
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    dayNames.forEach(day => {
        
        html += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Empty cells before first day
    
    for (let i = 0; i < startDay; i++) {
        
        html += `<div></div>`;
    }
    
    // Calendar days
    
    const today = getToday();
    
    for (let day = 1; day <= totalDays; day++) {
        
        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        
        const isToday = dateStr === today;
        
        const isFuture = dateStr > today;
        
        let completionClass = "none";
        
        if (!isFuture && habits.length > 0) {
            
            const completed = habits.filter(habit => 
                habit.completions.includes(dateStr)
            ).length;
            
            const percentage = (completed / habits.length) * 100;
            
            if (percentage === 100) {
                completionClass = "perfect";
            } else if (percentage >= 50) {
                completionClass = "good";
            } else if (percentage > 0) {
                completionClass = "fair";
            }
        }
        
        html += `
            <div class="calendar-day ${isToday ? "today" : ""} ${completionClass} ${isFuture ? "future" : ""}">
                ${day}
            </div>
        `;
    }
    
    grid.innerHTML = html;
}


// ================= REMINDERS =================

function openReminderModal() {
    
    const habits = getHabits();
    
    const select = document.getElementById("reminderHabit");
    
    select.innerHTML = habits.length ? 
        habits.map(h => `<option value="${h.id}">${escapeHtml(h.name)}</option>`).join("") :
        '<option value="">No habits available</option>';
    
    document.getElementById("reminderModal").classList.add("show");
}


function closeReminderModal() {
    
    document.getElementById("reminderModal").classList.remove("show");
    
    document.getElementById("reminderForm").reset();
    
    document.getElementById("reminderId").value = "";
    
    document.querySelectorAll(".day-checkbox").forEach(cb => cb.checked = false);
    
    selectedDays = [];
}


function handleReminderSubmit(event) {
    
    event.preventDefault();
    
    const id = document.getElementById("reminderId").value;
    
    const habitId = document.getElementById("reminderHabit").value;
    
    const time = document.getElementById("reminderTime").value;
    
    const days = Array.from(document.querySelectorAll(".day-checkbox:checked"))
        .map(cb => parseInt(cb.value));
    
    if (!habitId) {
        
        showToast("Error", "Please select a habit.");
        return;
    }
    
    if (days.length === 0) {
        
        showToast("Error", "Please select at least one day.");
        return;
    }
    
    const reminders = getReminders();
    
    if (id) {
        
        const index = reminders.findIndex(r => r.id === id);
        
        if (index !== -1) {
            
            reminders[index] = {
                ...reminders[index],
                habitId,
                time,
                days
            };
            
            showToast("Reminder updated", "Your reminder has been updated.");
        }
        
    } else {
        
        reminders.push({
            id: generateId(),
            habitId,
            time,
            days,
            enabled: true
        });
        
        showToast("Reminder created", "Your reminder has been set.");
        
        checkAchievement("reminder_setter");
    }
    
    saveReminders(reminders);
    
    closeReminderModal();
    
    renderReminders();
}


function renderReminders() {
    
    const reminders = getReminders();
    
    const habits = getHabits();
    
    const container = document.getElementById("remindersList");
    
    if (!reminders.length) {
        
        container.innerHTML = `
            <div class="empty-state" style="display: flex;">
                <div class="empty-icon">
                    <i class="fa-solid fa-bell"></i>
                </div>
                <h4>No reminders set</h4>
                <p>Set reminders to never miss a habit.</p>
            </div>
        `;
        
        return;
    }
    
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    container.innerHTML = reminders.map(reminder => {
        
        const habit = habits.find(h => h.id === reminder.habitId);
        
        if (!habit) return "";
        
        return `
            <div class="reminder-card" data-id="${reminder.id}">
                
                <div class="reminder-icon">
                    <i class="fa-solid fa-bell"></i>
                </div>
                
                <div class="reminder-details">
                    
                    <strong>${escapeHtml(habit.name)}</strong>
                    
                    <span>${formatTime(reminder.time)}</span>
                    
                    <div class="reminder-days">
                        ${reminder.days.map(d => 
                            `<span class="day-badge">${dayNames[d]}</span>`
                        ).join("")}
                    </div>
                    
                </div>
                
                <div class="reminder-actions">
                    
                    <button class="mini-action" data-action="edit-reminder" data-id="${reminder.id}">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    
                    <button class="mini-action danger" data-action="delete-reminder" data-id="${reminder.id}">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                    
                </div>
                
            </div>
        `;
    }).join("");
    
    // Attach event listeners
    
    container.querySelectorAll("[data-action]").forEach(btn => {
        
        btn.addEventListener("click", handleReminderAction);
    });
}


function handleReminderAction(event) {
    
    const action = event.currentTarget.dataset.action;
    
    const id = event.currentTarget.dataset.id;
    
    if (action === "edit-reminder") {
        
        const reminders = getReminders();
        
        const reminder = reminders.find(r => r.id === id);
        
        if (reminder) {
            
            document.getElementById("reminderId").value = reminder.id;
            
            document.getElementById("reminderHabit").value = reminder.habitId;
            
            document.getElementById("reminderTime").value = reminder.time;
            
            document.querySelectorAll(".day-checkbox").forEach(cb => {
                
                cb.checked = reminder.days.includes(parseInt(cb.value));
            });
            
            document.getElementById("reminderModalTitle").textContent = "Edit Reminder";
            
            document.getElementById("reminderModal").classList.add("show");
        }
        
    } else if (action === "delete-reminder") {
        
        if (confirm("Delete this reminder?")) {
            
            const reminders = getReminders().filter(r => r.id !== id);
            
            saveReminders(reminders);
            
            renderReminders();
            
            showToast("Reminder deleted", "The reminder has been removed.");
        }
    }
}


function formatTime(time) {
    
    const [hours, minutes] = time.split(":");
    
    const hour = parseInt(hours);
    
    const ampm = hour >= 12 ? "PM" : "AM";
    
    const hour12 = hour % 12 || 12;
    
    return `${hour12}:${minutes} ${ampm}`;
}


// ================= ACHIEVEMENTS =================

function checkAchievements() {
    
    const habits = getHabits();
    
    const achievements = getAchievements();
    
    const newlyUnlocked = [];
    
    // Check each achievement
    
    achievementDefinitions.forEach(def => {
        
        if (achievements.unlocked.includes(def.id)) return;
        
        let unlocked = false;
        
        switch (def.id) {
            
            case "first_habit":
                unlocked = habits.length >= 1;
                break;
                
            case "week_streak":
                unlocked = habits.some(h => calculateStreak(h) >= 7);
                break;
                
            case "month_streak":
                unlocked = habits.some(h => calculateStreak(h) >= 30);
                break;
                
            case "five_habits":
                unlocked = habits.length >= 5;
                break;
                
            case "ten_habits":
                unlocked = habits.length >= 10;
                break;
                
            case "perfect_day":
                const today = getToday();
                unlocked = habits.length > 0 && 
                    habits.every(h => h.completions.includes(today));
                break;
                
            case "hundred_completions":
                unlocked = getTotalCompletions() >= 100;
                break;
        }
        
        if (unlocked) {
            
            achievements.unlocked.push(def.id);
            
            achievements.points += def.points;
            
            newlyUnlocked.push(def);
        }
    });
    
    if (newlyUnlocked.length > 0) {
        
        saveAchievements(achievements);
        
        newlyUnlocked.forEach(def => {
            
            showToast(
                `Achievement Unlocked: ${def.name}!`,
                `You earned ${def.points} points!`
            );
        });
    }
}


function checkAchievement(id) {
    
    checkAchievements();
}


function renderAchievements() {
    
    const achievements = getAchievements();
    
    const container = document.getElementById("achievementsGrid");
    
    document.getElementById("totalBadges").textContent = achievements.unlocked.length;
    
    document.getElementById("totalPoints").textContent = achievements.points;
    
    container.innerHTML = achievementDefinitions.map(def => {
        
        const isUnlocked = achievements.unlocked.includes(def.id);
        
        return `
            <div class="achievement-badge ${isUnlocked ? "unlocked" : ""}">
                
                <div class="badge-icon">
                    <i class="fa-solid ${def.icon}"></i>
                </div>
                
                <h4>${def.name}</h4>
                
                <p>${def.description}</p>
                
                <span class="badge-points">+${def.points} pts</span>
                
            </div>
        `;
    }).join("");
}


// ================= NOTES =================

function openNoteModal() {
    
    const habits = getHabits();
    
    const select = document.getElementById("noteHabit");
    
    select.innerHTML = '<option value="">No specific habit</option>' +
        habits.map(h => `<option value="${h.id}">${escapeHtml(h.name)}</option>`).join("");
    
    document.getElementById("noteModal").classList.add("show");
}


function closeNoteModal() {
    
    document.getElementById("noteModal").classList.remove("show");
    
    document.getElementById("noteForm").reset();
    
    document.getElementById("noteId").value = "";
}


function handleNoteSubmit(event) {
    
    event.preventDefault();
    
    const id = document.getElementById("noteId").value;
    
    const title = document.getElementById("noteTitle").value.trim();
    
    const habitId = document.getElementById("noteHabit").value;
    
    const content = document.getElementById("noteContent").value.trim();
    
    if (!title || !content) {
        
        showToast("Error", "Please fill in all required fields.");
        return;
    }
    
    const notes = getNotes();
    
    if (id) {
        
        const index = notes.findIndex(n => n.id === id);
        
        if (index !== -1) {
            
            notes[index] = {
                ...notes[index],
                title,
                habitId,
                content,
                updatedAt: new Date().toISOString()
            };
            
            showToast("Note updated", "Your note has been updated.");
        }
        
    } else {
        
        notes.push({
            id: generateId(),
            title,
            habitId,
            content,
            createdAt: new Date().toISOString()
        });
        
        showToast("Note created", "Your note has been saved.");
        
        checkAchievement("note_taker");
    }
    
    saveNotes(notes);
    
    closeNoteModal();
    
    renderNotes();
}


function renderNotes() {
    
    const notes = getNotes();
    
    const habits = getHabits();
    
    const container = document.getElementById("notesGrid");
    
    if (!notes.length) {
        
        container.innerHTML = `
            <div class="empty-habits">
                <div class="empty-icon">
                    <i class="fa-solid fa-note-sticky"></i>
                </div>
                <h3>No notes yet</h3>
                <p>Create notes to track your thoughts and progress.</p>
            </div>
        `;
        
        return;
    }
    
    container.innerHTML = notes.map(note => {
        
        const habit = habits.find(h => h.id === note.habitId);
        
        const date = new Date(note.createdAt);
        
        return `
            <div class="note-card" data-id="${note.id}">
                
                <div class="note-header">
                    
                    <div>
                        
                        ${habit ? 
                            `<span class="note-habit-tag">${escapeHtml(habit.name)}</span>` : 
                            ""
                        }
                        
                        <h4>${escapeHtml(note.title)}</h4>
                        
                    </div>
                    
                    <div class="note-actions">
                        
                        <button class="mini-action" data-action="edit-note" data-id="${note.id}">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        
                        <button class="mini-action danger" data-action="delete-note" data-id="${note.id}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                        
                    </div>
                    
                </div>
                
                <div class="note-content">
                    ${escapeHtml(note.content)}
                </div>
                
                <div class="note-footer">
                    
                    <span class="note-date">${date.toLocaleDateString()}</span>
                    
                </div>
                
            </div>
        `;
    }).join("");
    
    // Attach event listeners
    
    container.querySelectorAll("[data-action]").forEach(btn => {
        
        btn.addEventListener("click", handleNoteAction);
    });
}


function handleNoteAction(event) {
    
    const action = event.currentTarget.dataset.action;
    
    const id = event.currentTarget.dataset.id;
    
    if (action === "edit-note") {
        
        const notes = getNotes();
        
        const note = notes.find(n => n.id === id);
        
        if (note) {
            
            document.getElementById("noteId").value = note.id;
            
            document.getElementById("noteTitle").value = note.title;
            
            document.getElementById("noteContent").value = note.content;
            
            document.getElementById("noteHabit").value = note.habitId || "";
            
            document.getElementById("noteModalTitle").textContent = "Edit Note";
            
            openNoteModal();
        }
        
    } else if (action === "delete-note") {
        
        if (confirm("Delete this note?")) {
            
            const notes = getNotes().filter(n => n.id !== id);
            
            saveNotes(notes);
            
            renderNotes();
            
            showToast("Note deleted", "The note has been removed.");
        }
    }
}


// ================= PROFILE & SETTINGS =================

function loadProfile() {
    
    const profile = getProfile();
    
    if (profile.name) {
        
        document.getElementById("profileName").value = profile.name;
        
        document.getElementById("profileTitle").value = profile.title;
        
        document.getElementById("profileInitial").textContent = 
            profile.name.charAt(0).toUpperCase();
        
        // Update header profile
        
        const profileInfo = document.querySelector(".profile-info");
        
        if (profileInfo) {
            
            profileInfo.querySelector("strong").textContent = profile.name;
            
            profileInfo.querySelector("span").textContent = profile.title || "Habit Tracker";
        }
    }
}


function handleProfileSubmit(event) {
    
    event.preventDefault();
    
    const name = document.getElementById("profileName").value.trim();
    
    const title = document.getElementById("profileTitle").value.trim();
    
    const profile = { name, title };
    
    saveProfile(profile);
    
    document.getElementById("profileInitial").textContent = 
        name.charAt(0).toUpperCase();
    
    // Update header profile
    
    const profileInfo = document.querySelector(".profile-info");
    
    if (profileInfo) {
        
        profileInfo.querySelector("strong").textContent = name || "My Habits";
        
        profileInfo.querySelector("span").textContent = title || "Daily Explorer";
    }
    
    showToast("Profile saved", "Your profile has been updated.");
}


function renderSettings() {
    
    const profile = getProfile();
    
    document.getElementById("profileName").value = profile.name || "";
    
    document.getElementById("profileTitle").value = profile.title || "";
    
    document.getElementById("profileInitial").textContent = 
        (profile.name || "U").charAt(0).toUpperCase();
}


function exportData() {
    
    const data = {
        habits: getHabits(),
        reminders: getReminders(),
        notes: getNotes(),
        achievements: getAchievements(),
        profile: getProfile(),
        theme: getTheme(),
        exportDate: new Date().toISOString()
    };
    
    const jsonString = JSON.stringify(data, null, 2);
    
    const blob = new Blob([jsonString], { type: "application/json" });
    
    const url = URL.createObjectURL(blob);
    
    // Open in new tab for viewing
    const newWindow = window.open(url, "_blank");
    
    if (newWindow) {
        
        newWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>HabitFlow Backup - ${getToday()}</title>
                <style>
                    body {
                        font-family: 'Courier New', monospace;
                        padding: 20px;
                        background: #f5f5f5;
                    }
                    pre {
                        background: white;
                        padding: 20px;
                        border-radius: 8px;
                        overflow-x: auto;
                        white-space: pre-wrap;
                        word-wrap: break-word;
                    }
                    h1 {
                        color: #6c63ff;
                    }
                </style>
            </head>
            <body>
                <h1>Habify Data Backup</h1>
                <p>Exported on: ${new Date().toLocaleString()}</p>
                <pre>${jsonString}</pre>
            </body>
            </html>
        `);
        
        newWindow.document.close();
        
        showToast("Data exported", "Your data has been opened in a new tab.");
        
    } else {
        
        // Fallback: download if popup blocked
        const a = document.createElement("a");
        
        a.href = url;
        
        a.download = `habitflow-backup-${getToday()}.json`;
        
        a.click();
        
        URL.revokeObjectURL(url);
        
        showToast("Data exported", "Your data has been downloaded.");
    }
}


function clearAllData() {
    
    if (confirm("Are you sure you want to delete all data? This cannot be undone.")) {
        
        localStorage.clear();
        
        showToast("Data cleared", "All data has been deleted.");
        
        setTimeout(() => location.reload(), 1500);
    }
}


// ================= HELPER FUNCTIONS =================

function escapeHtml(value) {
    
    const div = document.createElement("div");
    
    div.textContent = value;
    
    return div.innerHTML;
}


function showToast(title, message) {
    
    const toast = document.getElementById("toast");
    
    document.getElementById("toastTitle").textContent = title;
    
    document.getElementById("toastMessage").textContent = message;
    
    toast.classList.add("show");
    
    setTimeout(() => {
        
        toast.classList.remove("show");
    }, 3000);
}


function renderAll() {
    
    renderDashboard();
    
    renderAllHabits();
    
    renderAnalytics();
    
    updateHeader();
    
    setupDragAndDrop();
}


// ================= DRAG AND DROP =================

function setupDragAndDrop() {
    
    const habitList = document.getElementById("todayHabitList");
    
    if (!habitList) return;
    
    const habitRows = habitList.querySelectorAll(".habit-row");
    
    habitRows.forEach(row => {
        
        row.setAttribute("draggable", "true");
        
        row.addEventListener("dragstart", handleDragStart);
        
        row.addEventListener("dragend", handleDragEnd);
        
        row.addEventListener("dragover", handleDragOver);
        
        row.addEventListener("drop", handleDrop);
        
        row.addEventListener("dragenter", handleDragEnter);
        
        row.addEventListener("dragleave", handleDragLeave);
    });
}


let draggedItem = null;


function handleDragStart(event) {
    
    draggedItem = event.currentTarget;
    
    event.currentTarget.classList.add("dragging");
    
    event.dataTransfer.effectAllowed = "move";
}


function handleDragEnd(event) {
    
    event.currentTarget.classList.remove("dragging");
    
    document.querySelectorAll(".habit-row").forEach(row => {
        
        row.classList.remove("drag-over");
    });
}


function handleDragOver(event) {
    
    event.preventDefault();
    
    event.dataTransfer.dropEffect = "move";
}


function handleDragEnter(event) {
    
    event.currentTarget.classList.add("drag-over");
}


function handleDragLeave(event) {
    
    event.currentTarget.classList.remove("drag-over");
}


function handleDrop(event) {
    
    event.preventDefault();
    
    event.currentTarget.classList.remove("drag-over");
    
    if (draggedItem === event.currentTarget) return;
    
    const habitList = document.getElementById("todayHabitList");
    
    const allRows = Array.from(habitList.querySelectorAll(".habit-row"));
    
    const draggedIndex = allRows.indexOf(draggedItem);
    
    const targetIndex = allRows.indexOf(event.currentTarget);
    
    if (draggedIndex < targetIndex) {
        
        event.currentTarget.parentNode.insertBefore(
            draggedItem,
            event.currentTarget.nextSibling
        );
        
    } else {
        
        event.currentTarget.parentNode.insertBefore(
            draggedItem,
            event.currentTarget
        );
    }
    
    // Update habit order in storage
    
    const habits = getHabits();
    
    const draggedId = draggedItem.dataset.id;
    
    const targetId = event.currentTarget.dataset.id;
    
    const draggedHabitIndex = habits.findIndex(h => h.id === draggedId);
    
    const targetHabitIndex = habits.findIndex(h => h.id === targetId);
    
    if (draggedHabitIndex !== -1 && targetHabitIndex !== -1) {
        
        const [removed] = habits.splice(draggedHabitIndex, 1);
        
        habits.splice(targetHabitIndex, 0, removed);
        
        saveHabits(habits);
    }
    
    showToast("Order updated", "Habit order has been changed.");
}
