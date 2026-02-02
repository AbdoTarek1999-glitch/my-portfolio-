// JavaScript for Control Craft Modern War Webpage

// Image Swap on Click for all images with data-alt-src
document.querySelectorAll("img[data-alt-src]").forEach(img => {
    img.addEventListener("click", function() {
        let temp = this.src;
        this.src = this.dataset.altSrc;
        this.dataset.altSrc = temp;
    });
});


// 2. Form Validation
document.querySelector("form").addEventListener("submit", function(event) {
    let textarea = document.querySelector("textarea");
    if (textarea.value.trim() === "") {
        alert("Please enter your opinion before submitting!");
        event.preventDefault();
    }
});

// 3. Interactive Buttons (Hover Effects)
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("mouseover", function() {
        this.style.backgroundColor = "gold";
        this.style.color = "black";
    });
    button.addEventListener("mouseout", function() {
        this.style.backgroundColor = "black";
        this.style.color = "white";
    });
});

// 4. Show/Hide Dynamic Content
document.querySelector("#toggleContent").addEventListener("click", function() {
    let content = document.querySelector(".dynamic-content");
    if (content.style.display === "none" || content.style.display === "") {
        content.style.display = "block";
    } else {
        content.style.display = "none";
    }
});

// 5. Game Trailer Modal
const modal = document.createElement("div");
modal.innerHTML = `
    <div id="modal" class="modal" style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:white; padding:20px; border-radius:10px; box-shadow:0 0 10px black;">
        <video width="400" controls>
            <source src="videoplayback.mp4" type="video/mp4">
        </video>
        <br><button onclick="document.getElementById('modal').style.display='none'">Close</button>
    </div>
`;
document.body.appendChild(modal);
document.querySelector("#openModal").addEventListener("click", function() {
    document.getElementById("modal").style.display = "block";
});

document.querySelector("form").addEventListener("submit", function(event) {
    let textarea = document.querySelector("textarea");
    let input = textarea.value.trim();

    if (input.length < 10) {
        alert("Your opinion must be at least 10 characters long!");
        event.preventDefault();
    }
});

document.querySelector("#toggleContent").addEventListener("click", function() {
    let content = document.querySelector(".dynamic-content");
    content.style.display = content.style.display === "none" ? "block" : "none";
});

const modal = document.getElementById("modal");
document.getElementById("openModal").addEventListener("click", () => {
    modal.style.display = "block";
});
document.getElementById("closeModal").addEventListener("click", () => {
    modal.style.display = "none";
});


