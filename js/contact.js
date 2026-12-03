// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

function showError(input, message) {
input.classList.add("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = message;
}
function clearError(input) {
input.classList.remove("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = "";
}
function checkField(input) {
clearError(input);
if (input.validity.valueMissing) {
showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
return false;
}
if (input.validity.typeMismatch) {
showError(input, "Enter a valid email address.");
return false;
}
if (input.validity.tooShort) {
showError(input, `Please write at least ${input.minLength} characters.`);
return false;
}
return true;
}
form.addEventListener("submit", event => {
event.preventDefault();
let allGood = true;
form.querySelectorAll("[required]").forEach(field => {
if (!checkField(field)) allGood = false;
});
if (!allGood) {
form.querySelector(".is-invalid").focus();
return;
}
// success code goes here (Task 10)
});
form.addEventListener("input", event => {
if (event.target.classList.contains("is-invalid")) {
checkField(event.target);
}
});


