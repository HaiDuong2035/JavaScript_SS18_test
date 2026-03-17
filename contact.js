let users = [
    {stt: 1, name: "Nguyễn Văn An", phone: "0901234567", email: "nguyenvanan@email.com"},
    {stt: 2, name: "Trần Thị Bình", phone: "0912345678", email: "tranthibinh@email.com"},
    {stt: 3, name: "Lê Văn Cường", phone: "0923456789", email: "levancuong@email.com"},
    {stt: 4, name: "Phạm Thị Dung", phone: "0934567890", email: "phamthidung@email.com"},
    {stt: 5, name: "Hoàng Văn Em", phone: "0945678901", email: "hoangvanem@email.com"}
];
let contactName = document.getElementById("contact-name");
let contactPhone = document.getElementById("contact-phone");
let contactEmail = document.getElementById("contact-email");
let btnAdd = document.getElementById("btnAdd");
let autoId = 5;
const validationName = (nameInput) => {
    let nameValue = nameInput.trim();
    if (nameValue === "") {
        alert("Họ tên không được để trống!");
        return 1;
    } else if (nameValue.length < 2) {
        alert("Họ tên phải có ít nhất 2 ký tự!");
        return 1;
    // } else if () {
    //     alert("Họ tên không được chứa số hoặc ký tự đặc biệt!");
    //     return 1;
    };
    return 0;
};
const validationPhone = (phoneInput) => {
    let phoneValue = phoneInput.trim();
    if (phoneValue === "") {
        alert("Số điện thoại không được để trống!")
        return 1;
    } else if (/^(0|\+84)[0-9]{9,10}$/.test(phoneValue)) {
        alert("Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)");
        return 1;
    };
    return 0;
};
const validationEmail = (emailInput) => {
    let emailValue = emailInput.trim();
    if (emailValue === "") {
        alert("Email không được để trống!");
        return 1;
    } else if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        alert("Email không hợp lệ!");
        return 1;
    } else if (users.find(user => user.email === emailValue)) {
        alert("Email đã tồn tại trong danh bạ!");
        return 1;
    };
    return 0;
}
btnAdd.addEventListener("click", (e) => {
    e.preventDefault();
    if (validationName(contactName.value) === 1 || validationPhone(contactPhone.value) === 1 || validationEmail(contactEmail.value) === 1) {
        return;
    };
    autoId++;
    let contactBody = document.getElementById("contact-body");
    let user = document.createElement("tr");
    user.innerHTML = `
    <tr>
        <td>${autoId}</td>
        <td>${contactName.value}</td>
        <td>${contactPhone.value}</td>
        <td>${contactEmail.value}</td>
        <td>
            <div class="action-buttons">
            <button class="btn-edit">Sửa</button>
            <button class="btn-delete">Xóa</button>
            </div>
        </td>
    </tr>
    `
    contactBody.appendChild(user);
    alert("Thêm liên hệ thành công!");
});