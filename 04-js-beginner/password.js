        // ============================================
// PASSWORD GENERATOR - JAVASCRIPT
// ============================================

// Update length display when input changes
document.addEventListener('DOMContentLoaded', function() {
    const lengthInput = document.getElementById('length');
    const lengthDisplay = document.getElementById('lengthDisplay');
    
    lengthInput.addEventListener('input', function() {
        lengthDisplay.textContent = this.value;
    });
});

// Main password generation function
function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const includeUppercase = document.getElementById('includeUppercase').checked;
    const includeLowercase = document.getElementById('includeLowercase').checked;
    const includeNumbers = document.getElementById('includeNumbers').checked;
    const includeSymbols = document.getElementById('includeSymbols').checked;

    // Character sets
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?/~`-=';

    // Build character pool based on selections
    let characterPool = '';
    if (includeUppercase) characterPool += uppercaseChars;
    if (includeLowercase) characterPool += lowercaseChars;
    if (includeNumbers) characterPool += numberChars;
    if (includeSymbols) characterPool += symbolChars;

    // Validate selections
    if (characterPool === '') {
        alert('⚠️ Please select at least one character type!');
        return;
    }

    // Validate length
    if (length < 4 || length > 64) {
        alert('⚠️ Password length must be between 4 and 64 characters!');
        return;
    }

    // Generate password
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characterPool.length);
        password += characterPool[randomIndex];
    }

    // Display password
    document.getElementById('passwordOutput').value = password;

    // Show strength indicator
    showPasswordStrength(password, includeUppercase, includeLowercase, includeNumbers, includeSymbols);

    // Log to console
    console.log(`✓ Generated ${length}-character password`);
    console.log(`✓ Character types: ${countCharacterTypes(includeUppercase, includeLowercase, includeNumbers, includeSymbols)}`);
}

// Function to copy password to clipboard
function copyPassword() {
    const passwordOutput = document.getElementById('passwordOutput');
    
    if (!passwordOutput.value) {
        alert('⚠️ Please generate a password first!');
        return;
    }

    // Copy to clipboard
    passwordOutput.select();
    document.execCommand('copy');

    // Show toast notification
    showToast();

    // Log to console
    console.log('✓ Password copied to clipboard!');
}

// Function to show toast notification
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Function to calculate password strength
function showPasswordStrength(password, hasUpper, hasLower, hasNumbers, hasSymbols) {
    const strengthIndicator = document.getElementById('strengthIndicator');
    const length = password.length;
    
    let strength = 0;
    let strengthText = '';
    let strengthClass = '';

    // Calculate strength score
    if (length >= 8) strength++;
    if (length >= 12) strength++;
    if (length >= 16) strength++;
    if (hasUpper) strength++;
    if (hasLower) strength++;
    if (hasNumbers) strength++;
    if (hasSymbols) strength += 2;

    // Determine strength level
    if (strength <= 3) {
        strengthText = '🔴 Weak Password - Consider making it longer or more complex';
        strengthClass = 'strength-weak';
    } else if (strength <= 6) {
        strengthText = '🟡 Medium Password - Good, but could be stronger';
        strengthClass = 'strength-medium';
    } else {
        strengthText = '🟢 Strong Password - Excellent choice!';
        strengthClass = 'strength-strong';
    }

    // Display strength
    strengthIndicator.textContent = strengthText;
    strengthIndicator.className = 'strength-indicator ' + strengthClass;
    strengthIndicator.style.display = 'block';
}

// Helper function to count character types
function countCharacterTypes(upper, lower, numbers, symbols) {
    let count = 0;
    if (upper) count++;
    if (lower) count++;
    if (numbers) count++;
    if (symbols) count++;
    return count;
}

// Keyboard support - Press Enter to generate
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        generatePassword();
    }
});

console.log('🔐 Password Generator Loaded!');
console.log('✓ Features: Customizable length, character types, strength indicator');
console.log('✓ Press Enter or click the button to generate a password!');