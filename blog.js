document.addEventListener('DOMContentLoaded', () => {
    const blogContent = document.getElementById('blogContent');
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    if (postId) {
        // Display Specific Article
        const post = newsData.find(p => p.id == postId);

        if (post) {
            renderFullArticle(post);
        } else {
            blogContent.innerHTML = '<p style="text-align: center;">Article not found.</p>';
        }
    } else {
        // Display Blog List
        renderBlogList();
    }

    function renderFullArticle(post) {
        blogContent.innerHTML = `
            <div class="blog-post-full">
                <a href="blog.html" class="back-link">&larr; Back to Blog</a>
                <h1 class="blog-title">${post.title}</h1>
                <span class="blog-date">${post.date}</span>
                <img src="${post.image}" alt="${post.title}" class="blog-hero-image">
                <div class="blog-body">
                    ${post.fullText}
                </div>
            </div>
        `;
    }

    function renderBlogList() {
        if (!newsData || newsData.length === 0) {
            blogContent.innerHTML = '<p>No stories yet.</p>';
            return;
        }

        const grid = document.createElement('div');
        grid.className = 'blog-list-grid';

        newsData.forEach(post => {
            const card = document.createElement('div');
            card.className = 'blog-list-card';
            card.innerHTML = `
                <img src="${post.image}" alt="${post.title}">
                <div class="blog-card-content">
                    <h3>${post.title}</h3>
                    <span class="news-date">${post.date}</span>
                    <p>${post.summary}</p>
                    <a href="blog.html?id=${post.id}" class="btn btn-secondary">Read More</a>
                </div>
            `;
            grid.appendChild(card);
        });

        const title = document.createElement('h2');
        title.className = 'section-title';
        title.textContent = 'Development Log';

        blogContent.appendChild(title);
        blogContent.appendChild(grid);
    }
});
