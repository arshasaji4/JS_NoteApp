const titleInput = document.getElementById("titleInput");
const categoryInput = document.getElementById("categoryInput");
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");


// Load Notes
window.onload = () => {
    displayNotes();
};


// Add Note
addBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const text = noteInput.value.trim();

    // Validation
    if (title === "" || text === "") {
        alert("Please fill all fields!");
        return;
    }

    // Get Notes
    let notes = JSON.parse(localStorage.getItem("gradientNotes")) || [];

    // Note Object
    const note = {
        title,
        category,
        text,
        date: new Date().toLocaleString()
    };

    // Push Note
    notes.push(note);

    // Save
    localStorage.setItem("gradientNotes", JSON.stringify(notes));

    // Clear Inputs
    titleInput.value = "";
    noteInput.value = "";

    // Refresh
    displayNotes();

});


// Display Notes
function displayNotes(filteredNotes = null) {

    let notes = JSON.parse(localStorage.getItem("gradientNotes")) || [];

    let showNotes = filteredNotes || notes;

    notesContainer.innerHTML = "";

    // Empty State
    if (showNotes.length === 0) {

        notesContainer.innerHTML = `
        
        <div class="col-span-full text-center text-white text-2xl font-bold">
            No Notes Found
        </div>
        
        `;

        return;
    }

    // Loop Notes
    showNotes.forEach((note, index) => {

        const noteCard = document.createElement("div");

        noteCard.className =
            "bg-white/20 backdrop-blur-md border border-white/20 p-5 rounded-3xl shadow-xl text-white";

        noteCard.innerHTML = `
        
        <div class="flex justify-between items-center mb-3">

            <h2 class="text-2xl font-bold">
                ${note.title}
            </h2>

            <span class="bg-white/20 px-3 py-1 rounded-full text-sm">
                ${note.category}
            </span>

        </div>

        <p class="mb-4 break-words">
            ${note.text}
        </p>

        <p class="text-sm text-gray-200 mb-5">
            ${note.date}
        </p>

        <div class="flex gap-3">

            <button onclick="editNote(${index})"
                class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-xl">
                Edit
            </button>

            <button onclick="deleteNote(${index})"
                class="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl">
                Delete
            </button>

        </div>
        
        `;

        notesContainer.appendChild(noteCard);

    });

}


// Delete Note
function deleteNote(index) {

    let notes = JSON.parse(localStorage.getItem("gradientNotes")) || [];

    const confirmDelete = confirm("Delete this note?");

    if (!confirmDelete) return;

    notes.splice(index, 1);

    localStorage.setItem("gradientNotes", JSON.stringify(notes));

    displayNotes();

}


// Edit Note
function editNote(index) {

    let notes = JSON.parse(localStorage.getItem("gradientNotes")) || [];

    titleInput.value = notes[index].title;
    categoryInput.value = notes[index].category;
    noteInput.value = notes[index].text;

    // Remove Old Note
    notes.splice(index, 1);

    localStorage.setItem("gradientNotes", JSON.stringify(notes));

    displayNotes();

}


// Search
searchInput.addEventListener("keyup", () => {

    let notes = JSON.parse(localStorage.getItem("gradientNotes")) || [];

    let value = searchInput.value.toLowerCase();

    // Filter
    let filtered = notes.filter((note) =>

        note.title.toLowerCase().includes(value) ||
        note.category.toLowerCase().includes(value) ||
        note.text.toLowerCase().includes(value)

    );

    displayNotes(filtered);

});