// SusMur Job Portal - App Shell & State Management

// ==========================================
// 1. Initial / Default Data Configuration
// ==========================================

const DEFAULT_JOBS = [
    {
        id: "job_1",
        title: "Frontend Developer (React)",
        company: "SusMur Technologies",
        location: "Bengaluru, India",
        experience: "2",
        salary: "₹8 - 12 LPA",
        type: "Full-time",
        skills: "React, JavaScript, CSS3, HTML5, Git",
        desc: "We are looking for a creative Frontend Developer with 2+ years of experience in React.js and CSS. You will build user-friendly interfaces, work closely with backend APIs, and collaborate on premium client products.",
        status: "Active",
        postedAt: "2026-07-09"
    },
    {
        id: "job_2",
        title: "Backend Engineer (NodeJS)",
        company: "SusMur Technologies",
        location: "Hyderabad, India",
        experience: "3",
        salary: "₹10 - 15 LPA",
        type: "Remote",
        skills: "Node.js, Express, MongoDB, REST APIs, Docker",
        desc: "Join our core service team to scale scalable RESTful web APIs. Experience with async backend architecture, database indexing, and containerization is highly preferred.",
        status: "Active",
        postedAt: "2026-07-08"
    },
    {
        id: "job_3",
        title: "UI/UX Product Designer",
        company: "SusMur Technologies",
        location: "Remote",
        experience: "2",
        salary: "₹6 - 9 LPA",
        type: "Contract",
        skills: "Figma, Adobe XD, Wireframing, Prototyping",
        desc: "Looking for a design wizard who can wireframe and build high-fidelity interface design models. You should have a portfolio demonstrating clean layouts, modern glassmorphic designs, and interactive micro-animations.",
        status: "Active",
        postedAt: "2026-07-07"
    },
    {
        id: "job_4",
        title: "QA Engineer (Automation)",
        company: "SusMur Technologies",
        location: "Bengaluru, India",
        experience: "1",
        salary: "₹5 - 7 LPA",
        type: "Full-time",
        skills: "Selenium, Python, Cypress, Testing",
        desc: "We are seeking a QA Automation Analyst who can write unit and integration test scripts, track application performance bugs, and support continuous testing deployment workflows.",
        status: "Active",
        postedAt: "2026-07-06"
    },
    {
        id: "job_5",
        title: "Python AI Developer",
        company: "SusMur Technologies",
        location: "Hyderabad, India",
        experience: "0",
        salary: "₹7 - 10 LPA",
        type: "Full-time",
        skills: "Python, TensorFlow, PyTorch, SQL, Pandas",
        desc: "Fresher level role! Help train predictive intelligence modules and analyze corporate data patterns using statistical modeling APIs. Perfect opportunity for graduates who finished data analytics certification.",
        status: "Active",
        postedAt: "2026-07-05"
    },
    {
        id: "job_6",
        title: "Senior Software Engineer (Go)",
        company: "Google",
        location: "Bengaluru, India",
        experience: "5",
        salary: "₹35 - 45 LPA",
        type: "Full-time",
        skills: "Go, Kubernetes, Docker, System Design, gRPC",
        desc: "Design and implement scalable core infrastructure services using Go. Work on highly concurrent cloud microservices and drive platform efficiency.",
        status: "Active",
        postedAt: "2026-07-05"
    },
    {
        id: "job_7",
        title: "Azure Cloud Architect",
        company: "Microsoft",
        location: "Hyderabad, India",
        experience: "4",
        salary: "₹25 - 35 LPA",
        type: "Full-time",
        skills: "Azure, Terraform, C#, PowerShell",
        desc: "Lead cloud infrastructure designs, cost optimizations, and migrations for enterprise client programs. Automate deployments utilizing IaC templates.",
        status: "Active",
        postedAt: "2026-07-04"
    },
    {
        id: "job_8",
        title: "SDE-2 (AWS & Java)",
        company: "Amazon",
        location: "Bengaluru, India",
        experience: "3",
        salary: "₹28 - 38 LPA",
        type: "Remote",
        skills: "Java, AWS, DynamoDB, Microservices, Spring Boot",
        desc: "Help scale our e-commerce checkout pipeline. Handle concurrency issues, refine DynamoDB schemas, and lead small features from concept to production.",
        status: "Active",
        postedAt: "2026-07-03"
    },
    {
        id: "job_9",
        title: "Systems Engineer",
        company: "TCS",
        location: "Chennai, India",
        experience: "0",
        salary: "₹4 - 6 LPA",
        type: "Full-time",
        skills: "Java, SQL, HTML, CSS, JavaScript",
        desc: "Great opportunity for freshers! Support client software support, perform debug testing, run database scripts, and maintain application portals.",
        status: "Active",
        postedAt: "2026-07-02"
    },
    {
        id: "job_10",
        title: "Associate Consultant (Frontend)",
        company: "Infosys",
        location: "Pune, India",
        experience: "1",
        salary: "₹6 - 8 LPA",
        type: "Full-time",
        skills: "Angular, TypeScript, HTML5, CSS3, Git",
        desc: "Develop interactive web dashboards and coordinate frontend layouts. Collaborate with business analysts to build prototypes and production interfaces.",
        status: "Active",
        postedAt: "2026-07-01"
    }
];

const DEFAULT_CANDIDATES = [
    { id: "cand_1", name: "Rohan Sharma", role: "Frontend Developer (React)", status: "shortlisted", date: "2026-07-09", userEmail: "rajesh@naukri.com" },
    { id: "cand_2", name: "Sneha Reddy", role: "UI/UX Product Designer", status: "pending", date: "2026-07-08", userEmail: "sneha@naukri.com" },
    { id: "cand_3", name: "Vikram Malhotra", role: "Backend Engineer (NodeJS)", status: "rejected", date: "2026-07-08", userEmail: "vikram@naukri.com" },
    { id: "cand_4", name: "Priya Pillai", role: "Python AI Developer", status: "shortlisted", date: "2026-07-07", userEmail: "priya@naukri.com" },
    { id: "cand_5", name: "Amit Patel", role: "QA Engineer (Automation)", status: "pending", date: "2026-07-06", userEmail: "amit@naukri.com" }
];

const DEFAULT_PROFILE = {
    name: "Arjun Kumar",
    role: "HR Lead & Recruiter",
    email: "susmurhr@gmail.com",
    company: "SusMur Technologies",
    bio: "Passionate about identifying top engineering talent. Building high-performance product teams to craft tomorrow's technology systems.",
    avatarText: "AK"
};

const DEFAULT_USERS = [
    { email: "rajesh@naukri.com", password: "password123", name: "Rajesh Kumar", experience: "2", skills: "React, JavaScript, CSS3", resume: "rajesh_resume.pdf" },
    { email: "priya@naukri.com", password: "password123", name: "Priya Sharma", experience: "3", skills: "Node.js, Express, MongoDB, Docker", resume: "priya_backend_resume.pdf" },
    { email: "amit@naukri.com", password: "password123", name: "Amit Patel", experience: "1", skills: "Python, TensorFlow, SQL", resume: "amit_ai_resume.pdf" },
    { email: "sneha@naukri.com", password: "password123", name: "Sneha Reddy", experience: "2", skills: "Figma, Adobe XD, Wireframing", resume: "sneha_designer_resume.pdf" },
    { email: "vikram@naukri.com", password: "password123", name: "Vikram Malhotra", experience: "4", skills: "Selenium, Python, Cypress", resume: "vikram_qa_resume.pdf" },
    { email: "pooja@naukri.com", password: "password123", name: "Pooja Nair", experience: "0", skills: "HTML5, CSS3, JavaScript", resume: "pooja_fresher_resume.pdf" },
    { email: "john@naukri.com", password: "password123", name: "John Doe", experience: "5", skills: "Docker, Kubernetes, AWS, CI/CD", resume: "john_devops_resume.pdf" },
    { email: "jane@naukri.com", password: "password123", name: "Jane Smith", experience: "6", skills: "Agile, Scrum, JIRA, PMP", resume: "jane_pm_resume.pdf" },
    { email: "karan@naukri.com", password: "password123", name: "Karan Malhotra", experience: "3", skills: "React, Node.js, SQL, Git", resume: "karan_fullstack_resume.pdf" },
    { email: "meera@naukri.com", password: "password123", name: "Meera Sen", experience: "2", skills: "Python, Tableau, Excel, SQL", resume: "meera_analytics_resume.pdf" }
];

// ==========================================
// 2. State & Database Initialization
// ==========================================

function initializeDatabase() {
    if (!localStorage.getItem("susmur_jobs")) {
        localStorage.setItem("susmur_jobs", JSON.stringify(DEFAULT_JOBS));
    } else {
        let existingJobs = JSON.parse(localStorage.getItem("susmur_jobs")) || [];
        if (!existingJobs.some(j => j.company.toLowerCase() === "google")) {
            const extraJobs = DEFAULT_JOBS.filter(j => j.company.toLowerCase() !== "susmur technologies");
            existingJobs = existingJobs.concat(extraJobs);
            localStorage.setItem("susmur_jobs", JSON.stringify(existingJobs));
        }
    }
    if (!localStorage.getItem("susmur_candidates")) {
        localStorage.setItem("susmur_candidates", JSON.stringify(DEFAULT_CANDIDATES));
    } else {
        // Re-seed if candidates are missing userEmail (stale data from before fix)
        const existingCandidates = JSON.parse(localStorage.getItem("susmur_candidates")) || [];
        const defaultIds = DEFAULT_CANDIDATES.map(c => c.id);
        const hasStaleDefaults = existingCandidates.some(c => defaultIds.includes(c.id) && !c.userEmail);
        if (hasStaleDefaults) {
            // Preserve any user-created candidates, replace stale defaults
            const userCandidates = existingCandidates.filter(c => !defaultIds.includes(c.id));
            const refreshed = [...userCandidates, ...DEFAULT_CANDIDATES];
            localStorage.setItem("susmur_candidates", JSON.stringify(refreshed));
        }
    }
    if (!localStorage.getItem("susmur_profile")) {
        localStorage.setItem("susmur_profile", JSON.stringify(DEFAULT_PROFILE));
    }
    if (!localStorage.getItem("susmur_applications_count")) {
        localStorage.setItem("susmur_applications_count", "24");
    }
    if (!localStorage.getItem("susmur_users")) {
        localStorage.setItem("susmur_users", JSON.stringify(DEFAULT_USERS));
    } else {
        // Merge default demo users WITHOUT removing real registered accounts
        let existingUsers = JSON.parse(localStorage.getItem("susmur_users")) || [];
        const existingEmails = existingUsers.map(u => u.email.toLowerCase());
        const missingDefaults = DEFAULT_USERS.filter(du => !existingEmails.includes(du.email.toLowerCase()));
        if (missingDefaults.length > 0) {
            const merged = [...existingUsers, ...missingDefaults];
            localStorage.setItem("susmur_users", JSON.stringify(merged));
        }
    }
    if (!localStorage.getItem("susmur_applications")) {
        localStorage.setItem("susmur_applications", JSON.stringify([]));
    }
    if (!localStorage.getItem("susmur_saved_jobs")) {
        localStorage.setItem("susmur_saved_jobs", JSON.stringify({}));
    }
}

// Invoke on import
initializeDatabase();

// ==========================================
// Firebase Integration (Realtime DB Sync)
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyCitGafazjwbM1WnHOF_24LNnynDaLqSzc",
  authDomain: "susmur-job-portal.firebaseapp.com",
  projectId: "susmur-job-portal",
  storageBucket: "susmur-job-portal.firebasestorage.app",
  messagingSenderId: "836838904599",
  appId: "1:836838904599:web:b476deefb9e928a0381d52",
  measurementId: "G-FM58BKB725",
  databaseURL: "https://susmur-job-portal-default-rtdb.firebaseio.com"
};

// Initialize Firebase only if not already initialized
if (typeof firebase !== "undefined" && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const db = typeof firebase !== "undefined" ? firebase.database() : null;

const SYNC_KEYS = [
    "susmur_jobs",
    "susmur_candidates",
    "susmur_profile",
    "susmur_applications_count",
    "susmur_users",
    "susmur_applications",
    "susmur_saved_jobs"
];

// Helper: Firebase stores JS arrays as objects with numeric keys – convert back
function firebaseValToLocal(val) {
    if (val === null || val === undefined) return null;
    if (typeof val !== 'object') return val;
    const keys = Object.keys(val);
    const isArray = keys.length > 0 && keys.every(k => /^\d+$/.test(k));
    if (isArray) {
        const arr = [];
        keys.forEach(k => { arr[parseInt(k)] = firebaseValToLocal(val[k]); });
        return arr;
    }
    const obj = {};
    keys.forEach(k => { obj[k] = firebaseValToLocal(val[k]); });
    return obj;
}

let isWritingToFirebase = false;
let writeUnlockTimer = null;

// ── PUSH: Write specific keys to Firebase ─────────────────────────────────────
// Writes ONLY the specified keys (or all if none specified). No listeners, no race.
function pushToFirebase(keys) {
    if (!db) return Promise.resolve();
    
    // Set writing lock
    isWritingToFirebase = true;
    clearTimeout(writeUnlockTimer);

    const targetKeys = keys || SYNC_KEYS;
    const updates = {};
    targetKeys.forEach(key => {
        const raw = localStorage.getItem(key);
        if (raw !== null) {
            try { updates["susmur_data/" + key] = JSON.parse(raw); }
            catch(e) { updates["susmur_data/" + key] = raw; }
        }
    });

    return db.ref().update(updates)
        .then(() => {
            console.log("[SusMur] Pushed to Firebase:", targetKeys.join(", "));
            // Keep the lock for 1.5s to let the database update propagate and prevent any immediate stale polls
            writeUnlockTimer = setTimeout(() => {
                isWritingToFirebase = false;
            }, 1500);
        })
        .catch(err => {
            console.error("[SusMur] Push failed:", err);
            isWritingToFirebase = false;
        });
}

// ── PULL: Read from Firebase into localStorage ────────────────────────────────
// Reads from cloud and updates localStorage. Returns a promise.
function pullFromFirebase(keys) {
    if (!db) return Promise.resolve();
    // If a write is in progress, ignore pull to prevent overwriting local changes with stale cloud data
    if (isWritingToFirebase) {
        console.log("[SusMur] Pull skipped: Write lock active.");
        return Promise.resolve();
    }
    
    const targetKeys = keys || SYNC_KEYS;
    return db.ref("susmur_data").once("value").then(snapshot => {
        // Double check lock state inside promise resolve
        if (isWritingToFirebase) {
            console.log("[SusMur] Pull aborted: Write lock active.");
            return;
        }
        const data = snapshot.val();
        if (!data) return;
        targetKeys.forEach(key => {
            if (data[key] !== undefined) {
                const converted = firebaseValToLocal(data[key]);
                // Special merge logic for users: keep locally-registered accounts
                // that haven't synced to Firebase yet
                if (key === "susmur_users") {
                    const cloudUsers = Array.isArray(converted) ? converted : [];
                    const localUsers = JSON.parse(localStorage.getItem("susmur_users") || "[]");
                    const cloudEmails = cloudUsers.map(u => u.email.toLowerCase());
                    const localOnlyUsers = localUsers.filter(u => !cloudEmails.includes(u.email.toLowerCase()));
                    const merged = [...cloudUsers, ...localOnlyUsers];
                    localStorage.setItem(key, JSON.stringify(merged));
                } else {
                    localStorage.setItem(key, JSON.stringify(converted));
                }
            }
        });
        console.log("[SusMur] Pulled from Firebase:", targetKeys.join(", "));
    }).catch(err => console.error("[SusMur] Pull failed:", err));
}

// ── Legacy compat: other code calls syncToFirebase() ──────────────────────────
function syncToFirebase() { pushToFirebase(); }
function syncKeyToFirebase(key) { pushToFirebase([key]); }

// ==========================================
// EmailJS Configuration & Operations
// ==========================================

const EMAILJS_CONFIG = {
    publicKey: "EYZ7esCYkXbifbK7q",
    serviceId: "service_xq348zs",
    shortlistedTemplateId: "template_ttha12u",
    rejectedTemplateId: "template_kwza5bg"
};

// Initialize EmailJS SDK (only if the library is loaded on this page)
if (typeof emailjs !== "undefined") {
    emailjs.init(EMAILJS_CONFIG.publicKey);
}

function sendCandidateStatusEmail(candidate, newStatus) {
    if (typeof emailjs === "undefined") {
        console.warn("[SusMur] EmailJS SDK not loaded on this page.");
        return;
    }

    const name    = candidate.name;
    const email   = candidate.userEmail;
    const role    = candidate.role;

    let templateId;
    let subject;
    let message;

    if (newStatus === "shortlisted") {
        templateId = EMAILJS_CONFIG.shortlistedTemplateId;
        subject    = `Congratulations! You have been Shortlisted — ${role} at SusMur`;
        message    = `Congratulations!\n\nYou have been shortlisted.\n\nRegards\nSusMur HR Team`;
    } else if (newStatus === "rejected") {
        templateId = EMAILJS_CONFIG.rejectedTemplateId;
        subject    = `Application Update — ${role} at SusMur`;
        message    = `Thank you for applying.\n\nUnfortunately,\nyour application was not shortlisted this time.\n\nWe wish you success in your future opportunities.\n\nRegards\nSusMur HR Team`;
    } else {
        return;
    }

    const templateParams = {
        to_name:   name,
        to_email:  email,
        from_name: "SusMur HR Team",
        subject:   subject,
        message:   message,
        role:      role,
        job_title: role
    };

    emailjs.send(EMAILJS_CONFIG.serviceId, templateId, templateParams)
        .then((response) => {
            console.log(`[SusMur] ${newStatus} email sent to ${email} ✓`, response.status, response.text);
        })
        .catch((error) => {
            console.error(`[SusMur] Failed to send ${newStatus} email to ${email}:`, error);
        });
}

// ==========================================
// 3. Auth Management
// ==========================================

function checkAuth() {
    const session = localStorage.getItem("susmur_session");
    const userSession = localStorage.getItem("susmur_user_session");
    let currentPage = window.location.pathname.split("/").pop();
    
    // Normalize root path to index.html
    if (currentPage === "" || currentPage === "/") {
        currentPage = "index.html";
    }
    
    const isUserPage = currentPage.startsWith("user_");
    
    if (isUserPage) {
        if (currentPage.includes("user_login") || currentPage.includes("user_register") || currentPage.includes("user_forgot")) {
            if (userSession) {
                window.location.href = "user_dashboard.html";
            }
        } else {
            if (!userSession) {
                window.location.href = "user_login.html";
            }
        }
    } else {
        // Admin pages
        if (!session) {
            if (!currentPage.includes("index") && !currentPage.includes("qrcode") && !currentPage.includes("portal_qr") && !currentPage.includes("universal_qr")) {
                window.location.href = "index.html";
            }
        } else {
            if (currentPage.includes("index")) {
                window.location.href = "dashboard.html";
            }
        }
    }
}

function loginUser(email, password) {
    if (email === "susmurhr@gmail.com" && password === "Password@123") {
        localStorage.setItem("susmur_session", JSON.stringify({
            email: email,
            loginTime: Date.now()
        }));
        showToast("Welcome back! Login Successful.", "success");
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
        return true;
    } else {
        showToast("Invalid credentials. Try susmurhr@gmail.com / Password@123", "danger");
        return false;
    }
}

function logoutUser() {
    localStorage.removeItem("susmur_session");
    showToast("Logged out successfully.", "warning");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
}

// ==========================================
// User Portal Operations
// ==========================================

function getUsers() {
    return JSON.parse(localStorage.getItem("susmur_users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("susmur_users", JSON.stringify(users));
    pushToFirebase(["susmur_users"]);
}

function registerUser(name, email, password, experience, skills, resume, resumeData) {
    const users = getUsers();
    const emailLower = email.trim().toLowerCase();
    if (users.some(u => u.email.toLowerCase() === emailLower)) {
        showToast("This email is already registered! Please log in instead.", "danger");
        return false;
    }
    
    const newUser = {
        name: name.trim(),
        email: emailLower,
        password: password, // store as-is (no trim) so user can use spaces if they set them
        experience,
        skills,
        resume,            // filename (e.g. "my_resume.pdf")
        resumeData: resumeData || null  // base64 data URL — allows admin to open PDF
    };
    
    users.push(newUser);
    saveUsers(users);
    showToast("Account created successfully! Please log in now.", "success");
    
    return true;
}


function loginUserAccount(email, password) {
    const users = getUsers();
    const emailTrimmed = email.trim().toLowerCase();
    const passwordTrimmed = password.trim();
    const user = users.find(u => u.email.toLowerCase() === emailTrimmed && u.password === passwordTrimmed);
    if (user) {
        // Always store a fresh copy of user data in session
        const sessionData = { ...user };
        localStorage.setItem("susmur_user_session", JSON.stringify(sessionData));
        showToast(`Welcome back, ${user.name}!`, "success");
        setTimeout(() => {
            window.location.href = "user_dashboard.html";
        }, 800);
        return true;
    } else {
        showToast("Incorrect email or password. Please check and try again.", "danger");
        return false;
    }
}

function logoutUserAccount() {
    localStorage.removeItem("susmur_user_session");
    showToast("Logged out successfully.", "warning");
    setTimeout(() => {
        window.location.href = "user_login.html";
    }, 1000);
}

function recoverPassword(email) {
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
        return user.password;
    }
    if (email.toLowerCase() === "susmurhr@gmail.com") {
        return "Password@123";
    }
    return null;
}

function getUserApplications() {
    return JSON.parse(localStorage.getItem("susmur_applications")) || [];
}

function applyForJob(jobId) {
    const userSession = JSON.parse(localStorage.getItem("susmur_user_session"));
    if (!userSession) {
        showToast("Session expired. Please log in again.", "danger");
        return false;
    }
    
    const jobs = getJobs();
    const job = jobs.find(j => j.id === jobId);
    if (!job) {
        showToast("Job opening not found.", "danger");
        return false;
    }
    
    const apps = getUserApplications();
    if (apps.some(a => a.userEmail.toLowerCase() === userSession.email.toLowerCase() && a.jobId === jobId)) {
        showToast("You have already applied for this role.", "warning");
        return false;
    }
    
    const appId = "app_" + Date.now();
    const candId = "cand_" + Date.now();
    const appDate = new Date().toISOString().split("T")[0];
    
    const newApp = {
        id: appId,
        userEmail: userSession.email.toLowerCase(),
        userName: userSession.name,
        jobId: jobId,
        jobTitle: job.title,
        company: job.company,
        date: appDate,
        candidateId: candId,
        status: "Applied"
    };
    
    apps.unshift(newApp);
    localStorage.setItem("susmur_applications", JSON.stringify(apps));
    
    // Re-read the LATEST user data from DB (not stale session)
    const freshUsers = getUsers();
    const freshUser = freshUsers.find(u => u.email.toLowerCase() === userSession.email.toLowerCase()) || userSession;

    const candidates = getCandidates();
    const newCandidate = {
        id: candId,
        name: freshUser.name,
        role: job.title,
        status: "pending",
        date: appDate,
        userEmail: freshUser.email.toLowerCase(),
        jobId: jobId,
        company: job.company,
        // Carry resume data directly — so admin can view without cross-reference
        resume: freshUser.resume || null,
        resumeData: freshUser.resumeData || null,
        experience: freshUser.experience || null,
        skills: freshUser.skills || null
    };
    candidates.unshift(newCandidate);
    localStorage.setItem("susmur_candidates", JSON.stringify(candidates));
    
    let appCount = parseInt(localStorage.getItem("susmur_applications_count")) || 0;
    localStorage.setItem("susmur_applications_count", (appCount + 1).toString());
    
    pushToFirebase(["susmur_applications", "susmur_candidates", "susmur_applications_count"]);
    showToast(`Successfully applied to ${job.company}!`, "success");
    return true;
}

// ==========================================
// Saved Jobs Operations
// ==========================================

function getSavedJobs() {
    return JSON.parse(localStorage.getItem("susmur_saved_jobs")) || {};
}

function saveSavedJobs(savedObj) {
    localStorage.setItem("susmur_saved_jobs", JSON.stringify(savedObj));
    pushToFirebase(["susmur_saved_jobs"]);
}

/**
 * Toggles a job in/out of the current user's saved list.
 * @param {string} jobId
 * @returns {boolean} true if now saved, false if removed
 */
function toggleSaveJob(jobId) {
    const userSession = JSON.parse(localStorage.getItem("susmur_user_session"));
    if (!userSession) {
        showToast("Please log in to save jobs.", "danger");
        return false;
    }

    const saved = getSavedJobs();
    const userKey = userSession.email.toLowerCase();

    if (!saved[userKey]) saved[userKey] = [];

    const idx = saved[userKey].indexOf(jobId);
    if (idx === -1) {
        saved[userKey].push(jobId);
        saveSavedJobs(saved);
        return true;  // now saved
    } else {
        saved[userKey].splice(idx, 1);
        saveSavedJobs(saved);
        return false; // removed
    }
}

/**
 * Returns array of saved job IDs for current user.
 */
function getUserSavedJobIds() {
    const userSession = JSON.parse(localStorage.getItem("susmur_user_session"));
    if (!userSession) return [];
    const saved = getSavedJobs();
    return saved[userSession.email.toLowerCase()] || [];
}

// ==========================================
// 4. Data Operations (CRUD)
// ==========================================

// Jobs CRUD
function getJobs() {
    return JSON.parse(localStorage.getItem("susmur_jobs")) || [];
}

function saveJob(jobData) {
    const jobs = getJobs();
    if (jobData.id) {
        // Edit mode
        const index = jobs.findIndex(j => j.id === jobData.id);
        if (index !== -1) {
            jobs[index] = { ...jobs[index], ...jobData };
            localStorage.setItem("susmur_jobs", JSON.stringify(jobs));
            pushToFirebase(["susmur_jobs"]);
            showToast("Job updated successfully!", "success");
            return true;
        }
    } else {
        // Add mode
        const newJob = {
            ...jobData,
            id: "job_" + Date.now(),
            postedAt: new Date().toISOString().split("T")[0]
        };
        jobs.unshift(newJob);
        localStorage.setItem("susmur_jobs", JSON.stringify(jobs));
        pushToFirebase(["susmur_jobs"]);
        showToast("Job posted successfully!", "success");
        return true;
    }
    return false;
}

function deleteJob(id) {
    const jobs = getJobs();
    const filteredJobs = jobs.filter(j => j.id !== id);
    if (jobs.length !== filteredJobs.length) {
        localStorage.setItem("susmur_jobs", JSON.stringify(filteredJobs));
        pushToFirebase(["susmur_jobs"]);
        showToast("Job deleted successfully.", "warning");
        return true;
    }
    return false;
}

// Candidates CRUD
function getCandidates() {
    return JSON.parse(localStorage.getItem("susmur_candidates")) || [];
}

function updateCandidateStatus(id, newStatus) {
    const candidates = getCandidates();
    const index = candidates.findIndex(c => c.id === id);
    if (index !== -1) {
        const candidate = candidates[index];
        candidate.status = newStatus;
        localStorage.setItem("susmur_candidates", JSON.stringify(candidates));
        
        // Also update the susmur_applications table so candidate portal shows updated status
        const apps = getUserApplications();
        const appIndex = apps.findIndex(a => 
            a.userEmail && candidate.userEmail &&
            a.userEmail.toLowerCase() === candidate.userEmail.toLowerCase() &&
            (a.jobId === candidate.jobId || a.candidateId === candidate.id)
        );
        if (appIndex !== -1) {
            apps[appIndex].status = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
            localStorage.setItem("susmur_applications", JSON.stringify(apps));
        }
        
        // Sync both keys together in a single atomic push
        pushToFirebase(["susmur_candidates", "susmur_applications"]);
        
        showToast(`Candidate marked as ${newStatus}`, "success");
        
        // Send email status update via EmailJS
        sendCandidateStatusEmail(candidate, newStatus);
        
        return true;
    }
    return false;
}

// Profile Ops
function getProfile() {
    return JSON.parse(localStorage.getItem("susmur_profile")) || DEFAULT_PROFILE;
}

function saveProfile(profileData) {
    localStorage.setItem("susmur_profile", JSON.stringify(profileData));
    syncKeyToFirebase("susmur_profile");
    showToast("Profile changes updated!", "success");
    // Dispatch event to update dynamic layouts
    window.dispatchEvent(new Event("profileUpdated"));
    return true;
}

// Database stats helper
function getSystemStats() {
    const jobs = getJobs();
    const candidates = getCandidates();
    const activeJobs = jobs.filter(j => j.status === "Active").length;
    const appsCount = localStorage.getItem("susmur_applications_count") || "24";
    
    return {
        totalJobs: jobs.length,
        activeJobs: activeJobs,
        candidatesCount: candidates.length,
        applicationsCount: parseInt(appsCount)
    };
}

// ==========================================
// 5. Toast Notifications
// ==========================================

function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = "fa-check-circle";
    if (type === "danger") iconClass = "fa-exclamation-circle";
    if (type === "warning") iconClass = "fa-exclamation-triangle";
    
    toast.innerHTML = `
        <i class="fas ${iconClass}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove toast
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(50px)";
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ==========================================
// 6. Dynamic Sidebar and Theme Generator
// ==========================================

function initAppLayout() {
    const currentPage = window.location.pathname.split("/").pop();
    if (currentPage.startsWith("user_")) return; // Skip admin sidebar on user portal pages

    // Only render sidebar if the page contains a layout-wrapper (not on index.html)
    const wrapper = document.querySelector(".app-wrapper");
    if (!wrapper) return;
    
    const profile = getProfile();
    
    // Create sidebar container if it doesn't exist
    let sidebar = document.querySelector(".sidebar");
    if (!sidebar) {
        sidebar = document.createElement("aside");
        sidebar.className = "sidebar";
        wrapper.insertBefore(sidebar, wrapper.firstChild);
    }
    
    // Render sidebar contents with dynamic active link detection
    sidebar.innerHTML = `
        <div class="sidebar-header">
            <img src="assets/logo.jpeg" alt="SusMur Logo" class="sidebar-logo">
            <h1>SusMur</h1>
        </div>
        <ul class="sidebar-menu">
            <li class="${currentPage === "dashboard.html" ? "active" : ""}">
                <a href="dashboard.html"><i class="fas fa-chart-line"></i><span>Dashboard</span></a>
            </li>
            <li class="${currentPage === "jobs.html" ? "active" : ""}">
                <a href="jobs.html"><i class="fas fa-briefcase"></i><span>Manage Jobs</span></a>
            </li>
            <li class="${currentPage === "profile.html" ? "active" : ""}">
                <a href="profile.html"><i class="fas fa-user-circle"></i><span>Profile</span></a>
            </li>
        </ul>
        <div class="sidebar-footer">
            <div class="theme-toggle-row">
                <span>Dark Theme</span>
                <button class="btn-icon" id="theme-toggle-btn" title="Toggle Light/Dark Theme">
                    <i class="fas fa-moon"></i>
                </button>
            </div>
            <div class="user-profile-widget">
                <div class="user-avatar">${profile.avatarText || "AK"}</div>
                <div class="user-info">
                    <span class="user-name">${profile.name}</span>
                    <span class="user-role">${profile.role}</span>
                </div>
            </div>
            <button class="btn btn-secondary" id="logout-btn" style="width: 100%;">
                <i class="fas fa-sign-out-alt"></i> Logout
            </button>
        </div>
    `;
    
    // Create mobile navbar if it doesn't exist
    let mobileHeader = document.querySelector(".mobile-header");
    if (!mobileHeader) {
        mobileHeader = document.createElement("div");
        mobileHeader.className = "mobile-header";
        mobileHeader.innerHTML = `
            <img src="assets/logo.jpeg" alt="SusMur Logo" class="mobile-logo">
            <button class="hamburger" id="mobile-menu-toggle">
                <i class="fas fa-bars"></i>
            </button>
        `;
        wrapper.insertBefore(mobileHeader, wrapper.firstChild);
    }
    
    // Register actions
    setupLayoutEvents();
}

function setupLayoutEvents() {
    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    const currentTheme = localStorage.getItem("susmur_theme") || "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);
    
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const nowTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = nowTheme === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("susmur_theme", newTheme);
            updateThemeIcon(newTheme);
            showToast(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} Mode Enabled`, "success");
        });
    }
    
    // Hamburger menu toggle for mobile responsive layouts
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const sidebar = document.querySelector(".sidebar");
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            sidebar.classList.toggle("active");
            const icon = menuToggle.querySelector("i");
            if (sidebar.classList.contains("active")) {
                icon.className = "fas fa-times";
            } else {
                icon.className = "fas fa-bars";
            }
        });
        
        // Close sidebar on clicking outside
        document.addEventListener("click", (e) => {
            if (sidebar.classList.contains("active") && !sidebar.contains(e.target) && e.target !== menuToggle && !menuToggle.contains(e.target)) {
                sidebar.classList.remove("active");
                menuToggle.querySelector("i").className = "fas fa-bars";
            }
        });
    }
    
    // Logout
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            logoutUser();
        });
    }
}

function updateThemeIcon(theme) {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
        const icon = themeBtn.querySelector("i");
        if (theme === "light") {
            icon.className = "fas fa-sun";
            themeBtn.style.color = "var(--warning)";
        } else {
            icon.className = "fas fa-moon";
            themeBtn.style.color = "var(--text-main)";
        }
    }
}

// React to profile edits
window.addEventListener("profileUpdated", () => {
    const profile = getProfile();
    const avatar = document.querySelector(".user-avatar");
    const name = document.querySelector(".user-name");
    const role = document.querySelector(".user-role");
    
    if (avatar) avatar.textContent = profile.avatarText || "AK";
    if (name) name.textContent = profile.name;
    if (role) role.textContent = profile.role;
});

// Run layout generator on DOM load
document.addEventListener("DOMContentLoaded", () => {
    checkAuth();
    initAppLayout();
});
