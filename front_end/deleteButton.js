document.addEventListener("DOMContentLoaded", function() {
    const deleteButton = document.getElementById("deleteButton");

    deleteButton.addEventListener("click", event => {
        const confirmDelete = confirm("Are you sure you want to delete this?");

        if (confirmDelete) {
            // Your delete logic here
            alert("Deleted");
            const row = event.target.closest("tr");
            row.remove();
        } else {
            alert("Nothing is deleted.");
        }
    });
});