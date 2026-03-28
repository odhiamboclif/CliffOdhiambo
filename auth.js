// Get greeting based on time of day
function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) {
        return "Good Morning";
    } else if (hour >= 12 && hour < 17) {
        return "Good Afternoon";
    } else if (hour >= 17 && hour < 21) {
        return "Good Evening";
    } else {
        return "Good Night";
    }
}

// Check if user is already logged in
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser && window.location.pathname !== '/auth.html') {
        // User is logged in, allow access to other pages
        return true;
    } else if (!currentUser && window.location.pathname === '/index.html') {
        // User is not logged in, redirect to auth page
        window.location.href = 'auth.html';
        return false;
    }
    return !!currentUser;
}

function toggleForm() {
    document.getElementById('loginForm').classList.toggle('hidden');
    document.getElementById('signupForm').classList.toggle('hidden');
    clearErrors();
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(el => el.textContent = '');
}

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function signup() {
    clearErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    let isValid = true;
    
    // Validation
    if (name === '') {
        document.getElementById('signupNameError').textContent = 'Name is required';
        isValid = false;
    }
    
    if (email === '') {
        document.getElementById('signupEmailError').textContent = 'Email is required';
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('signupEmailError').textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (password === '') {
        document.getElementById('signupPasswordError').textContent = 'Password is required';
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('signupPasswordError').textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (confirmPassword !== password) {
        document.getElementById('signupConfirmPasswordError').textContent = 'Passwords do not match';
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(user => user.email === email)) {
        document.getElementById('signupEmailError').textContent = 'Email already exists';
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
        meals: [],
        bmi: null,
        bmiStatus: null
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Account created successfully! Please login.');
    toggleForm();
    
    // Clear form
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupConfirmPassword').value = '';
}

function login() {
    clearErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    let isValid = true;
    
    // Validation
    if (email === '') {
        document.getElementById('loginEmailError').textContent = 'Email is required';
        isValid = false;
    }
    
    if (password === '') {
        document.getElementById('loginPasswordError').textContent = 'Password is required';
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Find user
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        document.getElementById('loginEmailError').textContent = 'Invalid email or password';
        return;
    }
    
    // Store current user
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    alert('Login successful! Welcome ' + user.name);
    window.location.href = 'index.html';
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function updateCurrentUser(updatedData) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const currentUser = getCurrentUser();
    
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedData };
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
    }
}

// On page load
window.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (currentUser && document.body.classList.contains('need-auth')) {
        // Page requires authentication
        if (!currentUser) {
            window.location.href = '../auth.html';
        }
    }
});
