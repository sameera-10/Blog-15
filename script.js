let posts = [];

// Load JSON
fetch("posts.json")
  .then(res => res.json())
  .then(data => {
    posts = data;
    displayPosts();
  });

// Display Posts
function displayPosts() {
  const featuredDiv = document.getElementById("featured");
  const allDiv = document.getElementById("all");

  featuredDiv.innerHTML = "";
  allDiv.innerHTML = "";

  posts.forEach(post => {
    const postHTML = `
      <div class="post ${post.featured ? "featured" : ""}">
        <h3>${post.title}</h3>
        <p>${post.content}</p>
        <button class="delete" onclick="deletePost(${post.id})">Delete</button>
      </div>
    `;

    // Featured Section
    if (post.featured) {
      featuredDiv.innerHTML += postHTML;
    }

    // All Posts
    allDiv.innerHTML += postHTML;
  });
}

// Add Post
function addPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const isFeatured = document.getElementById("isFeatured").checked;

  if (!title || !content) {
    alert("Please fill all fields!");
    return;
  }

  const newPost = {
    id: Date.now(),
    title,
    content,
    featured: isFeatured
  };

  posts.unshift(newPost);
  displayPosts();

  // Clear form
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("isFeatured").checked = false;
}

// Delete Post
function deletePost(id) {
  posts = posts.filter(p => p.id !== id);
  displayPosts();
}
