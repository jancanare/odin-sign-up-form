function checkPasswordMatch() {
    const password = document.getElementById('password');
    const confirm = document.getElementById('confirm_password');
    const message = document.getElementById('message');

    if (password.value === confirm.value) {
        message.style.color = 'green';
        message.innerHTML = 'Matching';
        confirm.classList.remove('error'); // Remove red border
    } else {
        message.style.color = 'red';
        message.innerHTML = 'Not Matching';
        confirm.classList.add('error');    // Add red border
    }
}