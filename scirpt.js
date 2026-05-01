var expertise = document.getElementById('expertise')
 console.log("page is loaded")
const expimg = ["img1.jpg", "img2.jpg", "img3.jpg","img4.jpg","img5.jpg"];
const exp=["ma","hri"]

var img =0;
for (img ; img < expimg.length ;img++){
    expertise.innerHTML += ` <div class="bg-white p-4 rounded-xl shadow hover:scale-105">
          <img src=${expimg[img]} alt="" class="h-96 w-80">
          <h3 class="font-semibold text-xl mb-2 mt-4 hover:text-blue-700">${exp[img]}</h3>
          <p>Reliable components for smooth operations.</p>
        </div>`
}