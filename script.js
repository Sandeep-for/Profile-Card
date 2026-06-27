const followBtn = document.getElementById("followBtn");

let following = false;

followBtn.addEventListener("click", () => {

    following = !following;

    if(following){

        followBtn.innerText="Following";
        followBtn.style.background="#28a745";

    }else{

        followBtn.innerText="Follow";
        followBtn.style.background="#0077ff";

    }

});

const profileImage=document.getElementById("profileImage");

profileImage.onerror=function(){

    this.src="assets/default-avatar.png";

}