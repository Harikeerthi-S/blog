document.addEventListener("DOMContentLoaded", function () {

    fetch("https://dummyjson.com/posts?limit=30")
        .then(response => response.json())
        .then(data => {

            const container = document.getElementById("postsContainer");
            container.innerHTML = "";

            data.posts.forEach(post => {

                const col = document.createElement("div");
                col.className = "col-lg-4 col-md-6";

                const card = document.createElement("div");
                card.className = "card shadow-sm";

                const cardBody = document.createElement("div");
                cardBody.className = "card-body";

                // Title
                const title = document.createElement("h5");
                title.className = "card-title";
                title.textContent = post.title;

                // Full Description
                const body = document.createElement("p");
                body.className = "card-text";
                body.textContent = post.body;

                // Tags
                const tagsDiv = document.createElement("div");
                post.tags.forEach(tag => {
                    const span = document.createElement("span");
                    span.className = "badge bg-primary";
                    span.textContent = tag;
                    tagsDiv.appendChild(span);
                });

                // Stats
                const stats = document.createElement("div");
                stats.className = "stats text-muted";
                stats.innerHTML = `
                    👍 Likes: ${post.reactions.likes} |
                    👎 Dislikes: ${post.reactions.dislikes} |
                    👁 Views: ${post.views}
                `;

                cardBody.appendChild(title);
                cardBody.appendChild(body);
                cardBody.appendChild(tagsDiv);
                cardBody.appendChild(stats);

                card.appendChild(cardBody);
                col.appendChild(card);
                container.appendChild(col);
            });

        })
        .catch(error => {
            console.error("Error fetching posts:", error);
        });

});