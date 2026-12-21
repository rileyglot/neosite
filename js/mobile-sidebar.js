let toggled = false

function toggleSidebar() {
    if (toggled === false) {
    document.getElementById("sidebars").style.display = "flex";
    document.getElementById("sidebars").style.position = "absolute";
    document.getElementById("sidebars").style.margin = "auto";
    document.getElementById("sidebars").style.width = "95%";
    document.getElementById("sidebars").style.left = "0";
    document.getElementById("sidebars").style.right = "0";
    document.getElementById("sidebars").style.top = "-150px";
    document.getElementById("sidebars").style.zIndex = "10";
    document.getElementById("sidebars").style.backgroundColor = "#1c1234";
    document.getElementById("sidebars").style.borderRadius = "25px";
    document.getElementById("sidebars").style.border = "solid white 1px";
    document.getElementById("dropdown-background").style.display = "block";
    toggled = true
    } else {
    document.getElementById("sidebars").style.display = "none";
    document.getElementById("sidebars").style.position = "static";
    document.getElementById("sidebars").style.margin = "0";
    document.getElementById("sidebars").style.width = "15%";
    document.getElementById("sidebars").style.left = "0";
    document.getElementById("sidebars").style.right = "0";
    document.getElementById("sidebars").style.zIndex = "auto";
    document.getElementById("sidebars").style.backgroundColor = "rgb(0, 0, 0, 0)";
    document.getElementById("dropdown-background").style.display = "none";
    toggled = false
    }
}

// Doesn't return to normal when screen made wider, might cause issues with mobile/tablet device rotate 