const sideMenu = document.getElementById('sideMenu');

function openMenu(){
    sideMenu.style.transform ='translateX(-16rem)';
    // sideMenu.style.right = "0";
}
function closeMenu(){
    sideMenu.style.transform ='translateX(16rem)';
    // sideMenu.style.right = "-16rem";
}