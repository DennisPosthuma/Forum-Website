const textarea = document.getElementById("comment");

textarea.addEventListener("input", function () {
    this.style.height = "auto"; // Reset the height to 'auto' to recalculate
    this.style.height = this.scrollHeight + "px"; // Set the height based on content
});
