class movableObject {
    x = 120;
    y = 280;
    img;
    height = 150;
    width = 100;
    imageCache = {};

    loadImage(path) {
        this.img = new Image(); // this.img = document.getElementById('Image') <img id=' Iamage' src>
        this.img.src = path
    }

    loadImages(arr) {
        arr.forEach(path => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = path; 
        });

    }

    moveRight() {
        console.log('Moving right');
            
    }

    moveLeft() {
        
    }
}