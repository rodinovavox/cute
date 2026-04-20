// Khởi tạo EmailJS với Public Key từ hình 4 của bạn
(function() {
    emailjs.init("3piQy01A-0HZZWuqY");
})();

let doiCount = localStorage.getItem('doiCount') ? parseInt(localStorage.getItem('doiCount')) : 0;

document.addEventListener("DOMContentLoaded", () => {
    updateUI();
});

function fadeOut() {
    const screen1 = document.getElementById('annd');
    const screen2 = document.getElementById('options-screen');
    if (screen1 && screen2) {
        screen1.classList.add('fade-out');
        setTimeout(() => {
            screen1.classList.add('hidden');
            screen2.classList.remove('hidden');
        }, 1000);
    }
}

function sendEmail(messageContent) {
    // Service ID từ hình 1 và Template ID từ hình 3
    const serviceID = "service_n8wz0nq";
    const templateID = "template_me8bsgj";

    const templateParams = {
        name: "Bảo Anh",          // Khớp với {{name}} trong hình 2
        to_name: "Tiến Đạt",      // Khớp với {{to_name}} trong hình 2
        message: messageContent   // Khớp với {{message}} trong hình 2
    };

    emailjs.send(serviceID, templateID, templateParams)
        .then(function(response) {
           console.log('GỬI MAIL THÀNH CÔNG!', response.status, response.text);
        }, function(error) {
           console.log('GỬI MAIL THẤT BẠI...', error);
        });
}

function showStatus(text) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.innerText = text;
        toast.classList.add('show-toast');
        toast.classList.remove('hidden-toast');
        setTimeout(() => {
            toast.classList.remove('show-toast');
            toast.classList.add('hidden-toast');
        }, 10000);
    }
}

function handleNho() {
    sendEmail("vợ yêu anh đang nhớ anh nèeee");
    showStatus("Đã gửi nỗi nhớ thành công! Chồng sẽ nhận được mail ngay ❤️");
}

function handleDoi() {
    if (doiCount < 10) {
        doiCount++;
        localStorage.setItem('doiCount', doiCount);
        updateUI();
        sendEmail("bé iu của chồng đang giận, cho anh 5 phút nhắn bé đóo");
        showStatus("Đã báo dỗi! Đợi chồng 5 phút nhắn tin dỗ bé ngay nhé 😡");
    }
}

function updateUI() {
    if(document.getElementById('count-doi')) 
        document.getElementById('count-doi').innerText = doiCount;
    if(document.getElementById('water')) 
        document.getElementById('water').style.height = (doiCount * 10) + "%";
    
    const repairBox = document.getElementById('repair-box');
    const binh = document.getElementById('binh');
    if (doiCount >= 10) {
        if(binh) binh.classList.add('broken');
        if(repairBox) repairBox.classList.remove('hidden');
    } else {
        if(binh) binh.classList.remove('broken');
        if(repairBox) repairBox.classList.add('hidden');
    }
}

function repairBinh() {
    doiCount = 0;
    localStorage.setItem('doiCount', 0);
    updateUI();
}