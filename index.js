// Initial Sample Posts
const defaultPosts = [
  {
    id: 1,
    title: "Why Minimalist Web Design Still Wins",
    category: "Design",
    author: "Amara Okafor",
    date: "Nov 18, 2026",
    content: "Good design is as little design as possible. When websites strip away clutter, users find what they need faster and enjoy the experience more.\n\nFocus on clear typography, generous whitespace, and purposeful color contrast to make your content shine."
  },
  {
    id: 2,
    title: "Getting Started with Vanilla JavaScript",
    category: "Tech",
    author: "David Kamau",
    date: "Nov 15, 2026",
    content: "Before jumping into heavy frameworks, mastering core JavaScript gives you a superpower. Modern browser APIs handle DOM manipulation, fetch requests, and local storage cleanly without extra dependencies.\n\nStart by building small interactive tools like a blog or task manager."
  },
  {
    id: 3,
    title: "Building a Sustainable Morning Routine",
    category: "Lifestyle",
    author: "Sarah Jenkins",
    date: "Nov 10, 2026",
    content: "You don't need to wake up at 4:00 AM to be productive. The best routine is one you can stick to consistently.\n\nTry starting with 15 minutes of quiet reading, a glass of water, and writing down your top three priorities before checking your phone."
  }
];

// Load posts from localStorage or use defaults
let posts = JSON.parse(localStorage.getItem('blogPosts')) || defaultPosts;
let activeCategory = 'All';
let searchQuery = '';

// DOM Elements
const postsGrid = document.getElementById('posts-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('theme-toggle');

// Read Modal Elements
const readModal = document.getElementById('read-modal');
const closeReadModal = document.getElementById('close-read-modal');

// Write Modal Elements
const writeModal = document.getElementById('write-modal');
const openWriteModal = document.getElementById('open-write-modal');
const closeWriteModal = document.getElementById('close-write-modal');
const newPostForm = document.getElementById('new-post-form');

// Calculate estimated read time
function getReadTime(text) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

// Render Blog Posts
function renderPosts() {
  const filtered = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery) ||
                          post.content.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    postsGrid.innerHTML = `<p>No articles found matching your criteria.</p>`;
    return;
  }

  postsGrid.innerHTML = filtered.map(post => `
    <article class="post-card">
      <div>
        <span class="badge">${post.category}</span>
        <h3>${post.title}</h3>
        <p class="post-excerpt">${post.content.substring(0, 115)}...</p>
      </div>
      <div class="card-footer">
        <span>${post.date} • ${getReadTime(post.content)}</span>
        <button class="read-more" onclick="openArticle(${post.id})">Read →</button>
      </div>
    </article>
  `).join('');
}

// Open Full Article in Modal
window.openArticle = function(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  document.getElementById('modal-category').textContent = post.category;
  document.getElementById('modal-title').textContent = post.title;
  document.getElementById('modal-meta').textContent = `By ${post.author} • ${post.date} • ${getReadTime(post.content)}`;
  
  // Format paragraphs
  document.getElementById('modal-body').innerHTML = post.content
    .split('\n\n')
    .map(para => `<p>${para}</p>`)
    .join('');

  readModal.classList.remove('hidden');
};

// Category Filtering
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderPosts();
  });
});

// Live Search
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderPosts();
});

// Modal Controls
closeReadModal.addEventListener('click', () => readModal.classList.add('hidden'));
openWriteModal.addEventListener('click', () => writeModal.classList.remove('hidden'));
closeWriteModal.addEventListener('click', () => writeModal.classList.add('hidden'));

window.addEventListener('click', (e) => {
  if (e.target === readModal) readModal.classList.add('hidden');
  if (e.target === writeModal) writeModal.classList.add('hidden');
});

// Publish New Post
newPostForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const newPost = {
    id: Date.now(),
    title: document.getElementById('post-title').value,
    category: document.getElementById('post-category').value,
    author: document.getElementById('post-author').value,
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    content: document.getElementById('post-content').value
  };

  posts.unshift(newPost);
  localStorage.setItem('blogPosts', JSON.stringify(posts));
  
  newPostForm.reset();
  writeModal.classList.add('hidden');
  renderPosts();
});

// Dark Mode Toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Initial Render
renderPosts();
