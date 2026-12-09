function myfun(event) { 
    event.preventDefault();

    let title = document.getElementById("note-title").value;
    let description = document.getElementById("note-description").value;
    let error = document.getElementById("error-message");

    if (title.trim() === "") {
        error.textContent = "Title can't be empty";
        return;
    }

    if (title.trim().length < 3) {
        error.textContent = "Title must contain at least 3 characters";
        return;
    }

    if (description.trim() === "") {
        error.textContent = "Description cannot be empty";
        return;
    }

    if (description.trim().length < 5) {
        error.textContent = "Description must contain at least 5 characters";
        return;
    }

    error.textContent = "Note is valid";
}

let form = document.getElementById("form");
form.addEventListener("submit", myfun);
let titleInput = document.getElementById("note-title");
let descriptionInput = document.getElementById("note-description");
 let error = document.getElementById("error-message");
titleInput.addEventListener("input", function() {
error.textContent = "";
});

descriptionInput.addEventListener("input", function() {
error.textContent = "";
});