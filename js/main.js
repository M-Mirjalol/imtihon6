const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});
// ----------------------------------------CARD--------------------------------------
const card = [
    { img: "../images/1.png", title: "Barberton Daisy", narx: "$119.00" },
    { img: "../images/2.png", title: "Angel Wing Begonia", narx: "$169.00" },
    { img: "../images/3.png", title: "African Violet", narx: "$199.00" },
    { img: "../images/4.png", title: "Beach Spider Lily", narx: "$129.00" },
    { img: "../images/5.png", title: "Blushing Bromeliad", narx: "$139.00" },
    { img: "../images/6.png", title: "Aluminum Plant", narx: "$179.00" },
    { img: "../images/7.png", title: "Bird's Nest Fern", narx: "$99.00" },
    { img: "../images/8.png", title: "Broadleaf Lady Palm", narx: "$59.00" },
    { img: "../images/9.png", title: "Chinese Evergreen", narx: "$39.00" },
];

const userList = document.getElementById("userList");

function addUser() {
    let result = "";
    card.forEach((user) => {
        result += `
        <li class="item">
            <div class="card">
                <img class="img" src="${user.img}">
                <h1 class="card__title">${user.title}</h1>
                <p class="card__name">${user.narx}</p>
            </div>
        </li>
        `;
    });
    userList.innerHTML = result;
}

addUser();

// ---------------------------------------BLOG---------------------------------------

const posts = [
  {
    img: "images/no1.png",
    date: "September 12",
    read: "Read in 6 minutes",
    title: "Cactus & Succulent Care Tips",
    text: "Cacti are succulents are easy care plants for any home or patio.",
    link: "#"
  },
  {
    img: "images/no3.png",
    date: "September 13",
    read: "Read in 2 minutes",
    title: "Top 10 Succulents for Your Home",
    text: "Best in hanging baskets. Prefers medium to high light.",
    link: "#"
  },
  {
    img: "images/no2.png",
    date: "September 15",
    read: "Read in 3 minutes",
    title: "Cacti & Succulent Care Tips",
    text: "Cacti and succulents thrive in containers and because most are...",
    link: "#"
  },
  {
    img: "images/no4.png",
    date: "September 15",
    read: "Read in 2 minutes",
    title: "Best Houseplants Room By Room",
    text: "The benefits of houseplants are endless. In addition to..",
    link: "#"
  }
];

const blogList = document.getElementById("blogList");

function renderBlogs(items) {
  let html = "";
  items.forEach(post => {
    html += `
      <li class="blog-item">
        <article class="blog-card">
          <img src="${post.img}" alt="${escapeHtml(post.title)}">
          <div class="card-body">
            <div class="meta">${escapeHtml(post.date)} &nbsp; | &nbsp; ${escapeHtml(post.read)}</div>
            <h3 class="title">${escapeHtml(post.title)}</h3>
            <p class="excerpt">${escapeHtml(post.text)}</p>
            <a class="read-more" href="${post.link}">Read More →</a>
          </div>
        </article>
      </li>
    `;
  });
  blogList.innerHTML = html;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

renderBlogs(posts);
