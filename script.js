// Storage key constant
const STORAGE_KEY = 'registeredUsers';

// DOM Elements - Form
const form = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const submitBtn = form.querySelector('.submit-btn');

// DOM Elements - Feedback
const successMessage = document.getElementById('successMessage');
const usersList = document.getElementById('usersList');
const userCount = document.getElementById('userCount');

// DOM Elements - Errors
const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// DOM Elements - Password Strength
const passwordStrength = document.getElementById('passwordStrength');
const strengthBarFill = document.getElementById('strengthBarFill');
const strengthText = document.getElementById('strengthText');

// Validation configuration
const VALIDATION_RULES = {
    fullName: {
        minLength: 2,
        required: true
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
        minLength: 8,
        required: true
    }
};

// Form state
let isSubmitting = false;

/**
 * Load users from LocalStorage with safety checks
 */
function loadUsers() {
    try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (!storedData) {
            return [];
        }
        const users = JSON.parse(storedData);
        return Array.isArray(users) ? users : [];
    } catch (error) {
        console.error('Error loading users from storage:', error);
        return [];
    }
}

/**
 * Save users to LocalStorage with error handling
 */
function saveUsers(users) {
    try {
        if (!Array.isArray(users)) {
            throw new Error('Invalid users data');
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
        return true;
    } catch (error) {
        console.error('Error saving users to storage:', error);
        return false;
    }
}

/**
 * Clear all error messages and reset input states
 */
function clearErrors() {
    const inputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput];
    const errors = [fullNameError, emailError, passwordError, confirmPasswordError];
    
    inputs.forEach(input => {
        input.classList.remove('input-error', 'input-success');
    });
    
    errors.forEach(error => {
        error.textContent = '';
    });
}

/**
 * Display error message for a specific field
 */
function showError(inputElement, errorElement, message) {
    errorElement.textContent = message;
    inputElement.classList.add('input-error');
    inputElement.classList.remove('input-success');
}

/**
 * Show success state for a field
 */
function showSuccess(inputElement) {
    inputElement.classList.remove('input-error');
    inputElement.classList.add('input-success');
}

/**
 * Validate full name
 */
function validateFullName(name) {
    if (!name || name.trim().length === 0) {
        return 'Full name is required';
    }
    if (name.trim().length < VALIDATION_RULES.fullName.minLength) {
        return `Full name must be at least ${VALIDATION_RULES.fullName.minLength} characters`;
    }
    return null;
}

/**
 * Validate email format
 */
function validateEmail(email) {
    if (!email || email.trim().length === 0) {
        return 'Email address is required';
    }
    
    if (!VALIDATION_RULES.email.pattern.test(email.trim())) {
        return 'Please enter a valid email address';
    }
    
    return null;
}

/**
 * Check if email already exists
 */
function isEmailDuplicate(email) {
    const users = loadUsers();
    return users.some(user => user.email.toLowerCase() === email.toLowerCase().trim());
}

/**
 * Validate password
 */
function validatePassword(password) {
    if (!password || password.length === 0) {
        return 'Password is required';
    }
    if (password.length < VALIDATION_RULES.password.minLength) {
        return `Password must be at least ${VALIDATION_RULES.password.minLength} characters`;
    }
    return null;
}

/**
 * Validate password confirmation
 */
function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword || confirmPassword.length === 0) {
        return 'Please confirm your password';
    }
    if (password !== confirmPassword) {
        return 'Passwords do not match';
    }
    return null;
}

/**
 * Calculate password strength
 */
function calculatePasswordStrength(password) {
    if (!password || password.length === 0) {
        return null;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
    
    // Determine strength level
    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'medium';
    return 'strong';
}

/**
 * Update password strength indicator
 */
function updatePasswordStrength(password) {
    if (!password || password.length === 0) {
        passwordStrength.classList.remove('visible');
        strengthBarFill.className = 'strength-bar-fill';
        strengthText.textContent = '';
        strengthText.className = 'strength-text';
        return;
    }
    
    const strength = calculatePasswordStrength(password);
    
    passwordStrength.classList.add('visible');
    strengthBarFill.className = `strength-bar-fill ${strength}`;
    strengthText.className = `strength-text ${strength}`;
    strengthText.textContent = strength;
}

/**
 * Validate entire form
 */
function validateForm() {
    clearErrors();
    let isValid = true;
    
    const fullName = fullNameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    // Validate full name
    const fullNameErrorMsg = validateFullName(fullName);
    if (fullNameErrorMsg) {
        showError(fullNameInput, fullNameError, fullNameErrorMsg);
        isValid = false;
    } else {
        showSuccess(fullNameInput);
    }
    
    // Validate email
    const emailErrorMsg = validateEmail(email);
    if (emailErrorMsg) {
        showError(emailInput, emailError, emailErrorMsg);
        isValid = false;
    } else if (isEmailDuplicate(email)) {
        showError(emailInput, emailError, 'This email is already registered');
        isValid = false;
    } else {
        showSuccess(emailInput);
    }
    
    // Validate password
    const passwordErrorMsg = validatePassword(password);
    if (passwordErrorMsg) {
        showError(passwordInput, passwordError, passwordErrorMsg);
        isValid = false;
    } else {
        showSuccess(passwordInput);
    }
    
    // Validate confirm password
    const confirmPasswordErrorMsg = validateConfirmPassword(password, confirmPassword);
    if (confirmPasswordErrorMsg) {
        showError(confirmPasswordInput, confirmPasswordError, confirmPasswordErrorMsg);
        isValid = false;
    } else {
        showSuccess(confirmPasswordInput);
    }
    
    return isValid;
}

/**
 * Validate single field (for real-time validation)
 */
function validateField(field) {
    const value = field.value;
    let errorMsg = null;
    let errorElement = null;
    
    switch (field.id) {
        case 'fullName':
            errorMsg = validateFullName(value);
            errorElement = fullNameError;
            break;
        case 'email':
            errorMsg = validateEmail(value);
            if (!errorMsg && isEmailDuplicate(value)) {
                errorMsg = 'This email is already registered';
            }
            errorElement = emailError;
            break;
        case 'password':
            errorMsg = validatePassword(value);
            errorElement = passwordError;
            break;
        case 'confirmPassword':
            errorMsg = validateConfirmPassword(passwordInput.value, value);
            errorElement = confirmPasswordError;
            break;
    }
    
    if (errorElement) {
        errorElement.textContent = '';
        field.classList.remove('input-error', 'input-success');
        
        if (value.length > 0) {
            if (errorMsg) {
                showError(field, errorElement, errorMsg);
            } else {
                showSuccess(field);
            }
        }
    }
}

/**
 * Register new user
 */
function registerUser(userData) {
    const users = loadUsers();
    
    const newUser = {
        id: Date.now().toString(),
        fullName: userData.fullName.trim(),
        email: userData.email.trim().toLowerCase(),
        registeredAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    if (saveUsers(users)) {
        return true;
    }
    return false;
}

/**
 * Show success message temporarily
 */
function showSuccessMessage() {
    successMessage.classList.remove('hidden');
    setTimeout(() => {
        successMessage.classList.add('hidden');
    }, 5000);
}

/**
 * Clear form inputs
 */
function clearForm() {
    form.reset();
    clearErrors();
    passwordStrength.classList.remove('visible');
    strengthBarFill.className = 'strength-bar-fill';
    strengthText.textContent = '';
}

/**
 * Render users list
 */
function renderUsersList() {
    const users = loadUsers();
    
    // Update user count
    const count = users.length;
    userCount.textContent = `${count} ${count === 1 ? 'user' : 'users'}`;
    
    // Render users or empty state
    if (users.length === 0) {
        usersList.innerHTML = '<p class="empty-state">No users registered yet.</p>';
        return;
    }
    
    // Sort users by registration date (newest first)
    const sortedUsers = users.sort((a, b) => {
        return new Date(b.registeredAt) - new Date(a.registeredAt);
    });
    
    usersList.innerHTML = sortedUsers.map(user => `
        <div class="user-card">
            <div class="user-name">${escapeHtml(user.fullName)}</div>
            <div class="user-email">${escapeHtml(user.email)}</div>
        </div>
    `).join('');
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Handle form submission
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Prevent double submission
    if (isSubmitting) {
        return;
    }
    
    if (!validateForm()) {
        return;
    }
    
    // Set submitting state
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Registering...';
    
    const userData = {
        fullName: fullNameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    };
    
    // Simulate async operation
    setTimeout(() => {
        if (registerUser(userData)) {
            clearForm();
            showSuccessMessage();
            renderUsersList();
        } else {
            showError(emailInput, emailError, 'Failed to register user. Please try again.');
        }
        
        // Reset submitting state
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register';
    }, 300);
}

/**
 * Initialize application
 */
function init() {
    // Render initial users list
    renderUsersList();
    
    // Form submit listener
    form.addEventListener('submit', handleFormSubmit);
    
    // Real-time validation on blur
    fullNameInput.addEventListener('blur', () => validateField(fullNameInput));
    emailInput.addEventListener('blur', () => validateField(emailInput));
    passwordInput.addEventListener('blur', () => validateField(passwordInput));
    confirmPasswordInput.addEventListener('blur', () => validateField(confirmPasswordInput));
    
    // Clear errors on input
    fullNameInput.addEventListener('input', () => {
        if (fullNameError.textContent) {
            fullNameError.textContent = '';
            fullNameInput.classList.remove('input-error');
        }
    });
    
    emailInput.addEventListener('input', () => {
        if (emailError.textContent) {
            emailError.textContent = '';
            emailInput.classList.remove('input-error');
        }
    });
    
    passwordInput.addEventListener('input', () => {
        updatePasswordStrength(passwordInput.value);
        if (passwordError.textContent) {
            passwordError.textContent = '';
            passwordInput.classList.remove('input-error');
        }
    });
    
    confirmPasswordInput.addEventListener('input', () => {
        if (confirmPasswordError.textContent) {
            confirmPasswordError.textContent = '';
            confirmPasswordInput.classList.remove('input-error');
        }
    });
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
