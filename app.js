
let API_URL = 'https://jsonplaceholder.typicode.com/posts'; // API endpoint to fetch data from

fetch(API_URL)
    .then(response => response.json())
    .then(posts => {
        document.getElementById('posts').innerHTML = posts.map(post => `
            <div class="card mb-3">
            <h5 class="card-header">${post.id}</h5>
            <div class="card-body">
                <h5 class="card-title">${post.title}</h5>
                <p class="card-text">${post.body}</p>
                <a href="#" class="btn btn-primary">En savoir plus ...</a>
            </div>
            </div>
        `).join('');
    })
    .catch(error => console.error('Error fetching posts:', error));