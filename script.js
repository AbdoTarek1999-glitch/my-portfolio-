// --- Dark Mode Toggle ---

// 1. نحدد العناصر التي نحتاجها من الـ HTML
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme'); // نبحث في ذاكرة المتصفح عن الثيم المحفوظ

// 2. إذا كان هناك ثيم محفوظ، نقوم بتطبيقه
if (currentTheme) {
    document.body.classList.add(currentTheme);
  
    // إذا كان الثيم المحفوظ هو المظلم، نجعل الزر في وضع التشغيل
    if (currentTheme === 'dark-mode') {
        toggleSwitch.checked = true;
    }
}

// 3. دالة لتبديل الثيم
function switchTheme(e) {
    if (e.target.checked) {
        // إذا تم تفعيل الزر، أضف كلاس الوضع المظلم
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode'); // حفظ الاختيار في ذاكرة المتصفح
    } else {
        // إذا تم إيقاف الزر، احذف كلاس الوضع المظلم
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light-mode'); // حفظ الاختيار
    }    
}

// 4. ننتظر حدث الضغط على الزر لتشغيل الدالة
toggleSwitch.addEventListener('change', switchTheme, false);