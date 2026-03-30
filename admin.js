// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCvrU7BvAZNL7wMuJh0oQ9-8HuiFOmwVIo",
    authDomain: "eh-gen-x.firebaseapp.com",
    databaseURL: "https://eh-gen-x-default-rtdb.firebaseio.com",
    projectId: "eh-gen-x",
    storageBucket: "eh-gen-x.firebasestorage.app",
    messagingSenderId: "702774027026",
    appId: "1:702774027026:web:e290bfadd3aa99f41549cb",
    measurementId: "G-BDQ340MS33"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Global Variables
let posts = [];
let currentPage = 'home';

// ================ SIDEBAR FUNCTIONS ================
function toggleMenu() {
    let sidebar = document.getElementById("sidebar");
    let overlay = document.getElementById("overlay");
    
    if (!overlay) {
        createOverlay();
        overlay = document.getElementById("overlay");
    }
    
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
    
    let menuIcon = document.querySelector(".menu");
    if (sidebar.classList.contains("active")) {
        menuIcon.innerHTML = "✕";
    } else {
        menuIcon.innerHTML = "☰";
    }
}

function createOverlay() {
    let overlay = document.createElement('div');
    overlay.id = 'overlay';
    overlay.className = 'overlay';
    overlay.addEventListener('click', closeMenu);
    document.body.appendChild(overlay);
}

function closeMenu() {
    let sidebar = document.getElementById("sidebar");
    let overlay = document.getElementById("overlay");
    if (sidebar) sidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    
    let menuIcon = document.querySelector(".menu");
    if (menuIcon) menuIcon.innerHTML = "☰";
}

// ================ POSTS FUNCTIONS ================
function loadPosts() {
    const postsRef = database.ref('posts');
    postsRef.on('value', (snapshot) => {
        const data = snapshot.val();
        if (data) {
            posts = Object.keys(data).map(key => ({
                id: key,
                ...data[key]
            }));
            displayPosts(posts);
        } else {
            addDefaultPosts();
        }
    });
}

function addDefaultPosts() {
    const postsRef = database.ref('posts');
    const defaultPosts = [
        {
            title: "Free Website Source Code",
            description: "Download modern website HTML CSS JavaScript source code.",
            image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600",
            content: "This is a modern website template created using HTML, CSS and JavaScript. You can download and use this template for your own website project. It includes modern UI design, responsive layout and clean code.",
            features: "✔ Responsive Design\n✔ Modern UI\n✔ Easy to Customize\n✔ Free to Use",
            downloadUrl: "#",
            downloads: 0,
            views: 0,
            timestamp: Date.now()
        },
        {
            title: "Thumbnail Generator Tool",
            description: "Create AI YouTube thumbnails easily using this tool.",
            image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
            content: "Create stunning YouTube thumbnails with our AI-powered tool. Generate professional thumbnails in seconds with customizable templates.",
            features: "✔ AI Powered\n✔ Multiple Templates\n✔ HD Quality\n✔ Free to Use",
            downloadUrl: "#",
            downloads: 0,
            views: 0,
            timestamp: Date.now()
        },
        {
            title: "CapCut Pro Template",
            description: "Download trending CapCut template for video editing.",
            image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600",
            content: "Get access to premium CapCut Pro templates. Create viral videos with trending effects and transitions.",
            features: "✔ Pro Effects\n✔ Trending Templates\n✔ Easy to Edit\n✔ Regular Updates",
            downloadUrl: "#",
            downloads: 0,
            views: 0,
            timestamp: Date.now()
        }
    ];
    
    defaultPosts.forEach(post => {
        postsRef.push(post);
    });
}

function displayPosts(postsToShow) {
    const postsContainer = document.getElementById('postsContainer');
    if (!postsContainer) return;
    
    postsContainer.innerHTML = '';
    postsContainer.classList.remove('hidden');
    
    if (!postsToShow || postsToShow.length === 0) {
        postsContainer.innerHTML = '<div class="no-posts">No posts found</div>';
        return;
    }
    
    postsToShow.forEach(post => {
        const postElement = document.createElement('a');
        postElement.href = `details.html?id=${post.id}`;
        postElement.className = 'post';
        
        postElement.innerHTML = `
            <img src="${post.image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600'}" alt="${post.title}">
            <div class="post-text">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
                <div class="post-meta">
                    <span><i class="fas fa-download"></i> ${post.downloads || 0}</span>
                    <span><i class="fas fa-eye"></i> ${post.views || 0}</span>
                </div>
            </div>
        `;
        
        postsContainer.appendChild(postElement);
    });
}

// ================ DETAILS PAGE FUNCTIONS ================
function loadPostDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    if (!postId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Track view
    trackPostView(postId);
    
    const postRef = database.ref(`posts/${postId}`);
    postRef.on('value', (snapshot) => {
        const post = snapshot.val();
        if (post) {
            displayPostDetails(post, postId);
        } else {
            window.location.href = 'index.html';
        }
    });
}

function displayPostDetails(post, postId) {
    const detailsContainer = document.getElementById('detailsContainer');
    if (!detailsContainer) return;
    
    // Format features as list
    let featuresHtml = '';
    if (post.features) {
        const features = post.features.split('\n').filter(f => f.trim());
        if (features.length > 0) {
            featuresHtml = '<div class="features-section"><h3>Features:</h3><ul>';
            features.forEach(f => {
                featuresHtml += `<li>${f}</li>`;
            });
            featuresHtml += '</ul></div>';
        }
    }
    
    detailsContainer.innerHTML = `
        <img src="${post.image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600'}" class="details-img" alt="${post.title}">
        <h1>${post.title}</h1>
        <div class="details-description">${post.description}</div>
        <div class="details-content">${post.content}</div>
        ${featuresHtml}
        <a href="${post.downloadUrl || '#'}" 
           class="download-btn" 
           onclick="return handleDownload(event, '${postId}')">
            <i class="fas fa-download"></i> Download Now
        </a>
        <div class="post-stats">
            <span><i class="fas fa-download"></i> Downloads: ${post.downloads || 0}</span>
            <span><i class="fas fa-eye"></i> Views: ${post.views || 0}</span>
        </div>
    `;
}

function trackPostView(postId) {
    const viewsRef = database.ref(`posts/${postId}/views`);
    viewsRef.transaction((current) => {
        return (current || 0) + 1;
    });
}

function handleDownload(event, postId) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const downloadLink = event.currentTarget.getAttribute('href');
    
    if (downloadLink && downloadLink !== '#') {
        // Update download count
        const downloadsRef = database.ref(`posts/${postId}/downloads`);
        downloadsRef.transaction((current) => {
            return (current || 0) + 1;
        });
        
        // Open in new tab
        window.open(downloadLink, '_blank');
        
        // Show success message
        showMessage('Download started!', 'success');
    } else {
        showMessage('Download link not available!', 'error');
    }
    
    return false;
}

function showMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${text}</span>
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// ================ SEARCH FUNCTIONS ================
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            displayPosts(posts);
        } else {
            const filteredPosts = posts.filter(post => 
                post.title.toLowerCase().includes(searchTerm) || 
                (post.description && post.description.toLowerCase().includes(searchTerm))
            );
            displayPosts(filteredPosts);
        }
    });
}

// ================ PAGE NAVIGATION ================
function showContactPage() {
    closeMenu();
    
    const postsSection = document.querySelector('.posts');
    const contactBox = document.getElementById('contactBox');
    const developerBox = document.querySelector('.developer-box');
    
    if (postsSection) postsSection.style.display = 'none';
    if (contactBox) contactBox.style.display = 'block';
    if (developerBox) developerBox.style.display = 'none';
    
    currentPage = 'contact';
}

function showDeveloperPage() {
    closeMenu();
    
    const postsSection = document.querySelector('.posts');
    const contactBox = document.getElementById('contactBox');
    const developerBox = document.querySelector('.developer-box');
    
    if (postsSection) postsSection.style.display = 'none';
    if (contactBox) contactBox.style.display = 'none';
    if (developerBox) developerBox.style.display = 'block';
    
    currentPage = 'developer';
}

function showHomePage() {
    const postsSection = document.querySelector('.posts');
    const contactBox = document.getElementById('contactBox');
    const developerBox = document.querySelector('.developer-box');
    
    if (postsSection) postsSection.style.display = 'block';
    if (contactBox) contactBox.style.display = 'none';
    if (developerBox) developerBox.style.display = 'none';
    
    currentPage = 'home';
}

// ================ INITIALIZATION ================
document.addEventListener('DOMContentLoaded', function() {
    // Create overlay
    createOverlay();
    
    // Check which page we're on
    if (window.location.pathname.includes('details.html')) {
        loadPostDetails();
    } else {
        loadPosts();
        setupSearch();
    }
    
    // Close menu with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });
    
    // Handle back button
    window.addEventListener('popstate', function() {
        if (currentPage !== 'home') {
            showHomePage();
        }
    });
    
    // Add message styles if not exist
    addMessageStyles();
});

function addMessageStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .message {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 9999;
            animation: slideDown 0.3s ease;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .message.success {
            background: #4CAF50;
            color: white;
        }
        
        .message.error {
            background: #f44336;
            color: white;
        }
        
        @keyframes slideDown {
            from {
                top: -100px;
                opacity: 0;
            }
            to {
                top: 20px;
                opacity: 1;
            }
        }
        
        .post-meta {
            display: flex;
            gap: 15px;
            margin-top: 10px;
            font-size: 13px;
            color: #666;
        }
        
        .post-meta i {
            margin-right: 5px;
            color: #5a54ff;
        }
        
        .details-description {
            font-size: 18px;
            color: #666;
            margin: 15px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 12px;
        }
        
        .details-content {
            font-size: 16px;
            line-height: 1.8;
            color: #333;
            margin: 20px 0;
        }
        
        .features-section {
            background: white;
            padding: 20px;
            border-radius: 15px;
            margin: 20px 0;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        
        .features-section h3 {
            margin-bottom: 15px;
            color: #333;
        }
        
        .features-section ul {
            list-style: none;
            padding: 0;
        }
        
        .features-section li {
            padding: 10px 0;
            border-bottom: 1px solid #f0f0f0;
            color: #555;
        }
        
        .features-section li:last-child {
            border-bottom: none;
        }
        
        .post-stats {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin: 20px 0;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 12px;
        }
        
        .post-stats span {
            color: #666;
            font-size: 15px;
        }
        
        .post-stats i {
            margin-right: 8px;
            color: #5a54ff;
        }
        
        .no-posts {
            text-align: center;
            padding: 50px;
            color: #666;
            font-size: 18px;
        }
    `;
    document.head.appendChild(style);
}

// Export functions for global use
window.toggleMenu = toggleMenu;
window.showContactPage = showContactPage;
window.showDeveloperPage = showDeveloperPage;
window.showHomePage = showHomePage;
window.handleDownload = handleDownload;