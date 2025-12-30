function navegarHome(){
    const url = 'pages/Home.html'
    window.location.href = url;
}
const home = document.getElementById('homeButton');
home.onclick = navegarHome;