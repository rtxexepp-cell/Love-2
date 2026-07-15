const btn = document.getElementById("bth");

btn.addEventListener("click", () => {

    const file1 = document.getElementById("img1").files[0];
    const file2 = document.getElementById("img2").files[0];

    if (!file1 || !file2) {
        alert("กรุณาเลือกรูปให้ครบ 2 รูป");
        return;
    }

    const reader1 = new FileReader();
    const reader2 = new FileReader();

    let img1 = "";
    let img2 = "";

    reader1.onload = (e) => {
        img1 = e.target.result;

        if (img2 !== "") {
            saveAndGo();
        }
    };

    reader2.onload = (e) => {
        img2 = e.target.result;

        if (img1 !== "") {
            saveAndGo();
        }
    };


    reader1.readAsDataURL(file1);
    reader2.readAsDataURL(file2);


    function saveAndGo() {

    
        localStorage.setItem("image1", img1);
        localStorage.setItem("image2", img2);

        window.location.href = "g.html";
    }

});
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");


img1.addEventListener("change", () => {
    if (img1.files.length > 0) {
        btn1.classList.add("done");
        btn1.innerHTML = "✅ รูปที่ 1 พร้อม";
    }
});


img2.addEventListener("change", () => {
    if (img2.files.length > 0) {
        btn2.classList.add("done");
        btn2.innerHTML = "✅ รูปที่ 2 พร้อม";
    }
});