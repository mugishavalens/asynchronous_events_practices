async function fetchUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("User data fetched");
            resolve({ id: 1, name: "Mugisha" });
        }, 1000);
    });
}

async function fetchPosts(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Posts for user ${userId} fetched`);
            resolve([{ id: 101, title: "Post 1" }, { id: 102, title: "Post 2" }]);
        }, 1000);
    });
}


async function fetchComments(postId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Comments for post ${postId} fetched`);
            resolve([{ id: 1001, text: "Great post!" }, { id: 1002, text: "Nice read!" }]);
        }, 1000);
    });
}

async function executeTasks() {
    try {
        const user = await fetchUser();
        const posts = await fetchPosts(user.id);
        const comments = await fetchComments(posts[0].id);
        console.log("Final Result:", { user, posts, comments });
    } catch (error) {
        console.log("Error:", error);
    }
}

executeTasks();
