const Settings={
    data() {
        return {
            audioSound: null,
            audioMusic: null,
            stateSound: true,
            stateMusic: true,
        }
    },
    computed: {

    },
    methods: {
        playSound() {
            if (!this.audioSound) {
                this.audioSound = new Audio("./img/sonidoPrueba.mp3");
            }
            if (this.stateSound) {
                try {
                    this.audioSound.play()
                    console.log("Sonido iniciado")

                } catch (error) {
                    console.error("Error, no se reprodujo correctamente el sonido:", error)
                }
                this.stateSound = false;
                console.log("cambia a"+this.stateSound);
            } else {
                this.audioSound.pause()
                this.stateSound = true;
                this.audioSound=null;
                console.log("Sonido detenida")
            }
        },
        playMusic() {
            console.log("music");
            if (!this.audioMusic) {
                this.audioMusic = new Audio("./img/sonidoPrueba2.mp3");
                this.audioMusic.loop = true;
            }
            if (this.stateMusic) {
                try {
                    this.audioMusic.play()
                    console.log("Música iniciada")

                } catch (error) {
                    console.error("Error, no se reprodujo correctamente la musica:", error)
                }
                this.stateMusic = false;
            } else {
                this.audioMusic.pause()
                this.stateMusic = true;
                this.audioMusic=null;
                console.log("Música detenida")
            }
        }
    },
    template: `
        <main class="content-setting-aligth">
         <div class="backgound-settings">
            <div class="align-buttons">
                <button-settings icon="music" :onClick="playMusic"> hi</button-settings>
                <button-settings icon="backgroundSound" :onClick="playSound"> hi</button-settings>
            </div>
            <div class="final-image-settings"></div>
         </div>
        </main>
   `
};