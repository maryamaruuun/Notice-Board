const modal = document.getElementById("noticeModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.querySelector(".close");
const noticeList = document.getElementById("noticeList");

let notices = [];

openBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = closeModal;

function closeModal() {
  modal.style.display = "none";
}

function addNotice() {
  const title = titleInput.value;
  const desc = description.value;
  const type = document.getElementById("type").value;
  const dept = document.getElementById("department").value;

  if (!title || !desc || !type || !dept) {
    alert("Fill all fields");
    return;
  }

  notices.push({
    title,
    desc,
    type,
    dept,
    date: new Date().toDateString()
  });

  titleInput.value = "";
  description.value = "";

  closeModal();
  displayNotices(notices);
}

function displayNotices(list) {
  noticeList.innerHTML = "";

  list.forEach(n => {
    noticeList.innerHTML += `
      <div class="notice">
        <div class="notice-header">
          <h3 class="notice-title">${n.title}</h3>
          <div class="notice-tags">
            <span class="tag ${n.type.toLowerCase()}">${n.type}</span>
            <span class="tag department">${n.dept}</span>
          </div>
        </div>
        <p class="notice-desc">${n.desc}</p>
        <div class="notice-footer">${n.date}</div>
      </div>
    `;
  });
}

function filterNotices(dept, event) {
  document.querySelectorAll(".filters button")
    .forEach(btn => btn.classList.remove("active"));

  event.target.classList.add("active");

  if (dept === "All") {
    displayNotices(notices);
  } else {
    displayNotices(notices.filter(n => n.dept === dept));
  }
}
