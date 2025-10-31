/**
 * Main Vue Application - Game main interface
 * 
 * @fileoverview This is the main interface for the game. it's where the user will mostly interact with the project.
 * Most of the images will be loaded from here
 * 
 * @namespace GameInterface
 * @author Maria Paula, Yuliana Masis, Fabricio Mora
 * 
 * @example
 * // This creates the main Vue app instance
 * const app = Vue.createApp({...});
 * 
 * // Mount to DOM element with id="app"
 * const mountedApp = app.mount('#app');
 */

const app = Vue.createApp({
    data() {
        return {
            musicButton: '../img/MusicButton.svg',
            soundButton: '../img/SoundButton.svg',
            mainBackground: '../img/mainBackground.svg',
            weekImage: '../img/weekHolder.svg',
            exitImage: '../img/exitIcon.svg',
            settingsImage: '../img/settingsIcon.svg',
            seedBed:'../img/seedBed.svg',
            inventoryImage:'../img/IMG_1969.jpg',
            crops:[],
            money: 0,
            weekCount: 1,
            totalExp:0,
            storeIcon:'../img/storeIcon.svg',
            seedIcon:'../img/seedIcon.svg',
            toolsIcon:'../img/toolsIcon.svg',
            missionTable: '../img/missionTable.svg'

        }
    },
    computed:{

    },
    methods:{

    }
})