/* Hide / Show Navigation Menu */
function toggleNavScreen(show){
    const navScreen = document.getElementById('navScreen');

    if(show){
        navScreen.style.display = 'flex';
    } else {
        navScreen.style.display = 'none';
    }
}