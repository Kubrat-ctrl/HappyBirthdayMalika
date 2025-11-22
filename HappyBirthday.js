document.addEventListener('DOMContentLoaded', function() {
    var container = document.getElementById('balloon-container');
    var balloonCount = 300;
    var imagePath = 'j.png'; 

    function createBalloon() {
        var balloon = document.createElement('img');
        balloon.src = imagePath;
        balloon.alt = 'Flying Balloon';
        balloon.className = 'balloon';

        var randomLeft = Math.random() * 100;
        var randomBottom = -850 + Math.random() * 800; 
        var randomDelay = Math.random() * 0.5;
        var randomDelay = 0;
        var randomHue = Math.random() * 360;

        balloon.style.left = randomLeft + 'vw';
        
        balloon.style.bottom = randomBottom + 'px';
        balloon.style.animation = 'float 10s ease-in-out forwards'; 
        balloon.style.animationDelay = randomDelay + 's';
        balloon.style.filter = 'hue-rotate(' + randomHue + 'deg)';
        
        container.appendChild(balloon);
    }

    for (var i = 0; i < balloonCount; i++) {
        createBalloon();
    }
    
});