
const deadlineForm = document.querySelector("#deadline-form");
const assignmentInput = document.querySelector("#assignment-name");
const dueDateInput = document.querySelector("#due-date");
const deadlineResult = document.querySelector("#deadline-result");

deadlineForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const assignmentName = assignmentInput.value.trim();
  const dueDate = dueDateInput.value;

  const btn = document.querySelector("#notify-btn");
  btn.addEventListener("click", () => {
  let promise = Notification.requestPermission();
  // wait for permission
  promise.then((permission) => {
    if (permission === "granted") {
      const notification = new Notification("Assignment Reminder", {
        body: `Don't forget to work on ${assignmentName}!`,
      });
    }
});

function askNotificationPermission() {
  // Check if the browser supports notifications
  if (!("Notification" in window)) {
    console.log("This browser does not support notifications.");
    return;
  }
  Notification.requestPermission().then((permission) => {
    // set the button to shown or hidden, depending on what the user answers
    notificationBtn.style.display = permission === "granted" ? "none" : "block";
  });
}

  if (!assignmentName || !dueDate) {
    deadlineResult.textContent =
      "Please enter an assignment name and due date.";
    deadlineResult.className = "result error";
  } else {
    // Compare calendar dates, avoiding time-of-day differences.
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(dueDate + "T00:00:00");
    const daysLeft = Math.round(
      (deadline.getTime() - today.getTime()) / 86400000
    );

    if (daysLeft < 0) {
      deadlineResult.textContent =
        assignmentName + " is overdue. Please check your deadline.";
      deadlineResult.className = "result error";
    } else if (daysLeft <= 2) {
      const timing = daysLeft === 0
        ? "today"
        : daysLeft === 1
          ? "tomorrow"
          : "in 2 days";

      deadlineResult.textContent =
        "Reminder: " + assignmentName + " is due " + timing +
        ". Start working on it now!";
      deadlineResult.className = "result warning";
    } else {
      deadlineResult.textContent =
        assignmentName + " is not due soon. You have " +
        daysLeft + " days to prepare.";
      deadlineResult.className = "result success";
    }
  }
});
