const STORAGE_KEY = "habify_habits";

const THEME_KEY = "habify_theme";

const REMINDERS_KEY = "habify_reminders";

const NOTES_KEY = "habify_notes";

const ACHIEVEMENTS_KEY = "habify_achievements";

const PROFILE_KEY = "habify_profile";


function getHabits() {

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read habits:", error);
        return [];
    }
}


function saveHabits(habits) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(habits)
    );
}


function getTheme() {

    return "light";
}


function saveTheme(theme) {

    localStorage.setItem(
        THEME_KEY,
        theme
    );
}


function getReminders() {

    const data = localStorage.getItem(REMINDERS_KEY);

    if (!data) {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read reminders:", error);
        return [];
    }
}


function saveReminders(reminders) {

    localStorage.setItem(
        REMINDERS_KEY,
        JSON.stringify(reminders)
    );
}


function getNotes() {

    const data = localStorage.getItem(NOTES_KEY);

    if (!data) {
        return [];
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read notes:", error);
        return [];
    }
}


function saveNotes(notes) {

    localStorage.setItem(
        NOTES_KEY,
        JSON.stringify(notes)
    );
}


function getAchievements() {

    const data = localStorage.getItem(ACHIEVEMENTS_KEY);

    if (!data) {
        return { unlocked: [], points: 0 };
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read achievements:", error);
        return { unlocked: [], points: 0 };
    }
}


function saveAchievements(achievements) {

    localStorage.setItem(
        ACHIEVEMENTS_KEY,
        JSON.stringify(achievements)
    );
}


function getProfile() {

    const data = localStorage.getItem(PROFILE_KEY);

    if (!data) {
        return { name: "", title: "" };
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Unable to read profile:", error);
        return { name: "", title: "" };
    }
}


function saveProfile(profile) {

    localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(profile)
    );
}