// بسيط عشان الفورم ما يعطي error في الكونسول
function handleSubmit(event) {
    event.preventDefault();

    const status = document.getElementById("form-status");
    status.textContent = "Thank you! This form is for demo only.";

    // افراغ الحقول (اختياري)
    event.target.reset();
    return false;
}