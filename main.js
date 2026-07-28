/*=====================================
  Website UBKT Đảng ủy Công an
  File: assets/js/main.js
=====================================*/

document.addEventListener("DOMContentLoaded", function () {

    /* Cuộn mượt */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

    /* Đồng hồ */

    const clock = document.getElementById("clock");

    function updateClock(){

        if(!clock) return;

        const now = new Date();

        clock.innerHTML =
            now.toLocaleDateString("vi-VN") +
            " | " +
            now.toLocaleTimeString("vi-VN");

    }

    updateClock();

    setInterval(updateClock,1000);

});


/*=====================================
Nút lên đầu trang
=====================================*/

const topButton=document.createElement("button");

topButton.innerHTML="▲";

topButton.id="topButton";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.right="20px";
topButton.style.bottom="20px";
topButton.style.display="none";
topButton.style.padding="12px 15px";
topButton.style.background="#b30000";
topButton.style.color="#fff";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.cursor="pointer";
topButton.style.fontSize="18px";

window.addEventListener("scroll",()=>{

    if(document.documentElement.scrollTop>300){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


/*=====================================
Hiệu ứng khi cuộn
=====================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".container,.card").forEach(el=>{

el.style.opacity=0;

el.style.transform="translateY(40px)";

el.style.transition="all .6s ease";

observer.observe(el);

});


/*=====================================
Kiểm tra Form liên hệ
=====================================*/

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const inputs=form.querySelectorAll("input,textarea");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.border="1px solid red";

}else{

input.style.border="1px solid #ccc";

}

});

if(valid){

alert("Gửi thông tin thành công!");

form.reset();

}else{

alert("Vui lòng nhập đầy đủ thông tin.");

}

});

}