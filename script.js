function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}
function toggleFaq(button, num) {
    let answer = document.getElementById("faq" + num);

    if (answer.style.display === "block") {
        answer.style.display = "none";
        button.classList.remove("open");
    } else {
        answer.style.display = "block";
        button.classList.add("open");
    }
}
function showMessage() {
    alert("Thank you for submitting your feedback!");
}
