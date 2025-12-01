
function saveFile() {
    let name = document.getElementById("filename").value;
    let text = document.getElementById("editor").value;

    if (name.trim() === "") {
        alert("Enter a filename!");
        return;
    }

    localStorage.setItem("note_" + name, text);
    alert("Saved!");
}


function newFile() {
    if (!confirm("Clear the editor?")) return;
    document.getElementById("filename").value = "";
    document.getElementById("editor").value = "";
}


function openFile() {
    const fileList = document.getElementById("fileList");
    fileList.innerHTML = "";
    fileList.classList.remove("hidden");

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);

        
        if (key.startsWith("note_")) {
            let name = key.replace("note_", "");

            let div = document.createElement("div");
            div.className = "fileItem";
            div.innerText = name;

            div.onclick = function () {
                document.getElementById("filename").value = name;
                document.getElementById("editor").value = localStorage.getItem("note_" + name);
                fileList.classList.add("hidden");
            };

            fileList.appendChild(div);
        }
    }
}


function downloadFile() {
    let name = document.getElementById("filename").value || "untitled.txt";
    let text = document.getElementById("editor").value;

    let blob = new Blob([text], { type: "text/plain" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();

    URL.revokeObjectURL(url);
}
