const students = {
    "25IT001": { password: "abishek001", name: "ABISHEK S" },
    "25IT002": { password: "afshana002", name: "AFSHANA M" },
    "25IT003": { password: "arunkumar003", name: "ARUN KUMAR G" },
    "25IT004": { password: "dharani004", name: "DHARANI R" },
    "25IT005": { password: "dharanish005", name: "DHARANISH BALA S" },
    "25IT006": { password: "dharanitharan006", name: "DHARANITHARAN S" },
    "25IT007": { password: "dheena007", name: "DHEENADHAYALAN P" },
    "25IT008": { password: "dhivya008", name: "DHIVYADHARSHINI M" },
    "25IT009": { password: "gokul009", name: "GOKUL ESWAR R" },
    "25IT010": { password: "gokulr010", name: "GOKUL R" },
    "25IT011": { password: "gokulraj011", name: "GOKULRAJ K" },
    "25IT012": { password: "gracy012", name: "GRACY M" },
    "25IT013": { password: "harini013", name: "HARINI J" },
    "25IT014": { password: "haripriya014", name: "HARIPRIYA P" },
    "25IT015": { password: "harish015", name: "HARISH C" },
    "25IT016": { password: "hemapriya016", name: "HEMA PRIYA S" },
    "25IT017": { password: "janani017", name: "JANANI R" },
    "25IT018": { password: "janarthan018", name: "JANARTHAN M" },
    "25IT019": { password: "kanmani019", name: "KANMANI M" },
    "25IT020": { password: "keerthana020", name: "KEERTHANA B" },
    "25IT021": { password: "keshav021", name: "KESHAVNATHAN S" },
    "25IT022": { password: "kiran022", name: "KIRAN KUMAR S" },
    "25IT023": { password: "logesh023", name: "LOGESH S" },
    "25IT024": { password: "logeshv024", name: "LOGESH V" },
    "25IT025": { password: "mega025", name: "MEGAVARSHINI G" },
    "25IT026": { password: "mekala026", name: "MEKALA R" },
    "25IT027": { password: "mithra027", name: "MITHRA R" },
    "25IT028": { password: "naseer028", name: "MOHAMED NASEER M" },
    "25IT029": { password: "monikka029", name: "MONIKKA A" },
    "25IT030": { password: "nandha030", name: "NANDHA KESHAV R" },
    "25IT031": { password: "nandhitha031", name: "NANDHITHA R" },
    "25IT032": { password: "nava032", name: "NAVANITHAN S" },
    "25IT033": { password: "nithish033", name: "NITHISH P" },
    "25IT034": { password: "nivash034", name: "NIVASH M" },
    "25IT035": { password: "olirmathi035", name: "OLIRMATHI S P" },
    "25IT036": { password: "pandiyan036", name: "PANDIYAN R" },
    "25IT037": { password: "perarasu037", name: "PERARASU K" },
    "25IT038": { password: "poorna038", name: "POORNA S" },
    "25IT039": { password: "preethi039", name: "PREETHI R" },
    "25IT040": { password: "priya040", name: "PRIYA P" },
    "25IT041": { password: "priyadhar041", name: "PRIYADHARSHINI S" },
    "25IT042": { password: "priyathar042", name: "PRIYATHARSHIKA M" },
    "25IT043": { password: "pugaz043", name: "PUGAZHENDHIRAN D" },
    "25IT044": { password: "ragul044", name: "RAGUL R" },
    "25IT045": { password: "ranjith045", name: "RANJITH KUMAR K" },
    "25IT046": { password: "rohith046", name: "ROHITH V" },
    "25IT047": { password: "sakthi047", name: "SAKTHI S" },
    "25IT048": { password: "sandhosh048", name: "SANDHOSH S" },
    "25IT049": { password: "sanjay049", name: "SANJAY S" },
    "25IT050": { password: "sanjeevi050", name: "SANJEEVI V" },
    "25IT051": { password: "sanuya051", name: "SANUYA S" },
    "25IT052": { password: "santhosh052", name: "SANTHOSH M" },
    "25IT053": { password: "subha053", name: "SUBHAHARINI SRI K V" },
    "25IT054": { password: "thamara054", name: "THAMARAISELVI G" },
    "25IT055": { password: "thanishka055", name: "THANISHKA N" },
    "25IT056": { password: "thava056", name: "THAVAMANI S" },
    "25IT057": { password: "valli057", name: "VALLISWARAN M" },
    "25IT058": { password: "vyshnavi058", name: "VYSHNAVI R" },
    "25IT059": { password: "yoga059", name: "YOGAPRIYAN M" },
    "ADMIN": {
        password: "admin@123", name: "CLASS ADVISOR",
        role: "admin"
    },
};

function switchTab(el, type) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('regNo').placeholder =
        type === 'admin' ? 'Admin ID (ADMIN)' : 'Roll No (e.g. 25IT001)';
}

function handleLogin() {
    const reg = document.getElementById('regNo').value.trim().toUpperCase();
    const pass = document.getElementById('password').value.trim();
    const btn = document.getElementById('loginBtn');
    const box = document.getElementById('loginBox');

    btn.textContent = 'Checking...';
    btn.disabled = true;

    setTimeout(() => {
        if (students[reg] && students[reg].password === pass) {

            const isAdmin = students[reg].role === 'admin';

            btn.textContent = '✅ Welcome ' + students[reg].name + '!';
            box.classList.add('success-flash');

            // Save to localStorage
            localStorage.setItem('loggedStudent', reg);
            localStorage.setItem('loggedName', students[reg].name);
            localStorage.setItem('loggedRole', isAdmin ? 'admin' : 'student');
            localStorage.setItem('viewStudent', reg);

            setTimeout(() => {
                if (isAdmin) {
                    // ✅ ADMIN → Full marks sheet dashboard
                    window.location.href = 'dashboard.html';
                } else {
                    // ✅ STUDENT → Only their own profile
                    window.location.href = 'profile.html';
                }
            }, 1000);

        } else {
            btn.textContent = 'SIGN IN';
            btn.disabled = false;
            box.classList.add('shake');
            setTimeout(() => box.classList.remove('shake'), 600);
            document.getElementById('password').value = '';
            document.getElementById('password').placeholder = '❌ Wrong credentials!';
            setTimeout(() => {
                document.getElementById('password').placeholder = 'Password';
            }, 2000);
        }
    }, 1200);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
});