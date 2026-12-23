let liked = false;
function toggleLike() {
    liked = !liked;
    const likeBtn = document.getElementById("likeBtn");
    const btnText = document.getElementById("btnText");
    const btnIcon = document.getElementById("btnIcon");
    const likeCount= document.getElementById("likeCount");

   if(liked) {
       if (liked) 
        likeBtn.classList.add("liked");
        btnText.textContent = "Liked";
        btnIcon.className = "fa-solid fa-heart";
        likeCount.textContent = "1 like";
    } else {
        likeBtn.classList.remove("liked");
        btnText.textContent = "Like";
        btnIcon.className = "fa-regular fa-heart";
        likeCount.textContent = "0 likes";
    }
}
    
