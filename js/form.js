document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const tip = document.querySelector('.tip');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const pwd = document.getElementById('pwd').value;
            const agree = document.getElementById('agree').checked;

            // Reset tip
            tip.className = 'tip';
            tip.textContent = '';

            // Validation
            // 1. Username length: 6-12
            if (username.length < 6 || username.length > 12) {
                tip.classList.add('error');
                tip.textContent = '用户名长度需6-12位';
                return;
            }

            // 2. Password: at least 1 letter + 1 number
            const hasLetter = /[a-zA-Z]/.test(pwd);
            const hasNumber = /[0-9]/.test(pwd);
            if (!hasLetter || !hasNumber) {
                tip.classList.add('error');
                tip.textContent = '密码需包含至少1个字母和1个数字';
                return;
            }

            // 3. Agreement (Implicitly checked by 'required' attribute, but good to double check)
            if (!agree) {
                tip.classList.add('error');
                tip.textContent = '请同意用户协议';
                return;
            }

            // Success
            tip.classList.add('success');
            tip.textContent = '登录成功，即将跳转首页';
            
            setTimeout(function() {
                window.location.href = '../index.html';
            }, 1000);
        });
    }
});
