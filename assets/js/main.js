/* Variables */
let showNavList = false;

/* Hide / Show Navigation Menu */
function toggleNavScreen(show){
    const navScreen = document.getElementById('navScreen');

    if(show){
        navScreen.style.display = 'flex';
    } else {
        navScreen.style.display = 'none';
    }
}

/* Hide / Show Navigation List */
function toggleNavList(){
    const navList = document.getElementById('navList');
    const navListItems = navList.getElementsByTagName('a');

    showNavList = !showNavList;

    if(showNavList){
        navList.style.height = 'calc(3rem *' + navListItems.length + ')';
        navList.style.top = '6rem';
    } else {
        navList.style.height = '0';
        navList.style.top = '1rem';
    }
}