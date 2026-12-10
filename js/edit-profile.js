const studentData = sessionStorage.getItem("loggedInStudent");

if (!studentData) {
    window.location.href = "login.html";
} else {
    const student = JSON.parse(studentData);

    // Load the student's existing details
    document.getElementById("editName").value = student.name || "";
    document.getElementById("editRoll").value = student.roll || "";
    document.getElementById("editBranch").value = student.branch || "";
    document.getElementById("editSemester").value = student.semester || "";
    document.getElementById("editDob").value = student.dob || "";
    document.getElementById("editEmail").value = student.email || "";
    document.getElementById("editPhone").value = student.phone || "";
    document.getElementById("editAddress").value = student.address || "";
    document.getElementById("editBloodGroup").value = student.bloodGroup || "";

    // Save updated details
    document.getElementById("editProfileForm").addEventListener("submit", function(event) {
        event.preventDefault();

        const updatedStudent = {
            ...student,
            name: document.getElementById("editName").value.trim(),
            branch: document.getElementById("editBranch").value.trim(),
            semester: document.getElementById("editSemester").value.trim(),
            dob: document.getElementById("editDob").value.trim(),
            email: document.getElementById("editEmail").value.trim(),
            phone: document.getElementById("editPhone").value.trim(),
            address: document.getElementById("editAddress").value.trim(),
            bloodGroup: document.getElementById("editBloodGroup").value.trim()
        };

        // Update localStorage
        let students = JSON.parse(localStorage.getItem("gcetStudents")) || [];

        const index = students.findIndex(
            s => s.roll === student.roll
        );

        if (index !== -1) {
            students[index] = {
                ...students[index],
                ...updatedStudent
            };

            localStorage.setItem("gcetStudents", JSON.stringify(students));
        }

        // Update current login session
        sessionStorage.setItem("loggedInStudent", JSON.stringify(updatedStudent));

        alert("✓ Profile Updated Successfully!\n\nYour changes have been saved.");

window.location.href = "profile.html";
    });
}