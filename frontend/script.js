// --- 1. CONFIGURATION & GLOBAL VARIABLES ---

// This is the URL of your FastAPI backend.
// Make sure your backend is running!
const API_URL = 'http://127.0.0.1:8000';

// Get references to the HTML elements we need to work with
const postForm = document.getElementById('new-post-form');
const postsContainer = document.getElementById('posts-container');
const authorSelect = document.getElementById('author-select');
const titleInput = document.getElementById('title-input');
const contentTextarea = document.getElementById('content-textarea');

// --- 2. CORE FUNCTIONS (Fetch, Create, Delete) ---

/**
 * Fetches all posts from the backend and displays them.
 */
async function fetchPosts() {
    try {
        const response = await fetch(`${API_URL}/posts`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const posts = await response.json();

        // Clear the "Loading..." message
        postsContainer.innerHTML = '';

        // If there are no posts, show a message
        if (posts.length === 0) {
            postsContainer.innerHTML = '<p class="card">No posts yet. Be the first!</p>';
            return;
        }

        // Loop through each post and create an HTML element for it
        posts.forEach(post => {
            const postElement = createPostElement(post);
            postsContainer.appendChild(postElement);
        });

    } catch (error) {
        console.error('Error fetching posts:', error);
        postsContainer.innerHTML = '<p class="card" style="color: red;">Error loading posts. Is the backend running?</p>';
    }
}

/**
 * Handles the submission of the new post form.
 * @param {Event} event - The form submission event
 */
async function handleFormSubmit(event) {
    // Prevent the form from actually submitting (which would refresh the page)
    event.preventDefault();

    // Get the values from the form
    const postData = {
        title: titleInput.value,
        content: contentTextarea.value,
        author_id: parseInt(authorSelect.value) // Convert string value to an integer
    };

    // Check if author is selected
    if (isNaN(postData.author_id)) {
        alert('Please select an author.');
        return;
    }

    try {
        // Send the data to the backend using a POST request
        const response = await fetch(`${API_URL}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData), // Convert the JS object to a JSON string
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Reset the form fields
        postForm.reset();

        // Refresh the post list to show the new post
        await fetchPosts();

    } catch (error) {
        console.error('Error creating post:', error);
        alert('Error creating post. Check the console for details.');
    }
}

/**
 * Deletes a post when its delete button is clicked.
 * @param {number} postId - The ID of the post to delete
 */
async function deletePost(postId) {
    // Confirm before deleting
    if (!confirm('Are you sure you want to delete this post?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/posts/${postId}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Refresh the post list to show the post has been removed
        await fetchPosts();

    } catch (error) {
        console.error('Error deleting post:', error);
        alert('Error deleting post. Check the console for details.');
    }
}

// --- 3. HELPER FUNCTIONS ---

/**
 * Creates an HTML <article> element for a single post.
 * @param {object} post - The post object from the backend
 * @returns {HTMLElement} - The fully constructed post element
 */
function createPostElement(post) {
    const postCard = document.createElement('article');
    postCard.className = 'card post-card';

    // Get the first letter of the author's name for the avatar
    const authorInitial = post.author.username.charAt(0).toUpperCase();
    
    // Format the timestamp to be more readable
    const timestamp = new Date(post.created_at).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
    });

    // Use template literals to build the inner HTML
    postCard.innerHTML = `
        <div class="post-header">
            <div class="post-avatar">${authorInitial}</div>
            <div class="post-author-info">
                <span class="post-author">${post.author.username}</span>
                <span class="post-timestamp">${timestamp}</span>
            </div>
        </div>
        <div class="post-content">
            <h2>${post.title}</h2>
            <p>${post.content.replace(/\n/g, '<br>')}</p> <!-- Replace newlines with <br> tags -->
        </div>
        <div class="post-actions">
            <button class="btn btn-danger delete-button" data-id="${post.post_id}">
                Delete
            </button>
        </div>
    `;

    // Find the delete button *within this card* and add its click listener
    const deleteBtn = postCard.querySelector('.delete-button');
    deleteBtn.addEventListener('click', () => {
        deletePost(post.post_id);
    });

    return postCard;
}


// --- 4. INITIALIZATION ---

// Add an event listener to run when the HTML document is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Fetch and display all posts as soon as the page loads
    fetchPosts();

    // Add an event listener for the new post form submission
    postForm.addEventListener('submit', handleFormSubmit);
});
