// Html'den elemanları javascript kısmına tanıtma
const nav = document.querySelector(".nav_links");
const menuBtn = document.querySelector(".nav_menu_btn");
const menuIcon = document.querySelector("#menu-icon");


// menuBtn'e Tıklanınca Nav Açma/Kapama
menuBtn.addEventListener("click", () => {
    // Nav'e open class'ını ekle/çıkar
    nav.classList.toggle("open");

    // nav kısmının açık mı kapalı mı olduğunu kontrol et
    const isOpen = nav.classList.contains("open");

    // isOpen değerine göre menü ikonunu değiştir
    menuIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});
