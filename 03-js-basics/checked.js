const checkbox = document.getElementById('myCheckbox');
const button = document.getElementById('checkButton');
const result = document.getElementById('result');

button.onclick = function() {
    if (checkbox.checked) {
        result.textContent = "✅ The checkbox is checked.";
    } else {
        result.textContent = "❌ The checkbox is not checked.";
    }
  }

const newsletterCheckbox = document.getElementById('newsletterCheckbox');
const button2 = document.getElementById('button2');
const resultNewsletter = document.getElementById('result2');

button2.onclick = function() {
    if (newsletterCheckbox.checked) {
        resultNewsletter.textContent = "✅ You are subscribed to the newsletter.";
    } else {
        resultNewsletter.textContent = "❌ You are not subscribed to the newsletter.";
    }
};
const R1 = document.getElementById('R1');
const R2 = document.getElementById('R2');
const R3 = document.getElementById('R3');
const button3 = document.getElementById('button3');
const result3 = document.getElementById('result3');

button3.onclick = function() {
    if (R1.checked) {
        result3.textContent = "✅ Will get update on E-mail.";
    } else if (R2.checked) {
        result3.textContent = "✅ Will get update on WhatsApp.";
    } else if (R3.checked) {
        result3.textContent = "✅ Will get update on Message.";
    } else {
        result3.textContent = "Plzz select medium.";
    }
};
