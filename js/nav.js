document.addEventListener('DOMContentLoaded', function() {
    // 说明：此处使用 BOM(window.scrollY) + DOM(classList) 实现导航吸顶动态效果
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Carousel Logic (Only runs if elements exist, i.e., on Homepage)
    const quotes = document.querySelectorAll('.quote-item');
    if (quotes.length > 0) {
        let currentQuote = 0;
        
        // Show first quote initially
        quotes[0].classList.add('active');

        setInterval(() => {
            // Hide current
            quotes[currentQuote].classList.remove('active');
            
            // Calculate next
            currentQuote = (currentQuote + 1) % quotes.length;
            
            // Show next
            quotes[currentQuote].classList.add('active');
        }, 3000);
    }

    // Community Logic (Only runs if elements exist, i.e., on Community page)
    const communityForm = document.getElementById('communityForm');
    const postList = document.getElementById('postList');
    if (communityForm && postList) {
        const storageKey = 'shanhaijing_posts';

        const renderPost = (post) => {
            const item = document.createElement('article');
            item.className = 'post-item';

            const title = document.createElement('h4');
            title.textContent = post.title;

            const meta = document.createElement('div');
            meta.className = 'post-meta';
            meta.textContent = `${post.author} · ${post.topic} · ${post.time}`;

            const content = document.createElement('p');
            content.textContent = post.content;

            item.append(title, meta, content);
            postList.prepend(item);
        };

        const loadPosts = () => {
            try {
                const raw = window.localStorage.getItem(storageKey);
                const posts = raw ? JSON.parse(raw) : [];
                posts.forEach(renderPost);
            } catch (e) {
                window.localStorage.removeItem(storageKey);
            }
        };

        const savePost = (post) => {
            const raw = window.localStorage.getItem(storageKey);
            const posts = raw ? JSON.parse(raw) : [];
            posts.push(post);
            window.localStorage.setItem(storageKey, JSON.stringify(posts));
        };

        loadPosts();

        communityForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const author = communityForm.querySelector('#author').value.trim();
            const topic = communityForm.querySelector('#topic').value;
            const title = communityForm.querySelector('#title').value.trim();
            const content = communityForm.querySelector('#content').value.trim();

            if (!author || !title || !content) return;
            if (content.length < 10) return;

            const time = new Date().toLocaleString('zh-CN', { hour12: false });
            const post = { author, topic, title, content, time };

            savePost(post);
            renderPost(post);
            communityForm.reset();
        });
    }
});
