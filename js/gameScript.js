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
const GameScript = {
    components: {
        'settings': Settings
    },
    data() {
        return {
            showSettings: false
        };
    },
    props: {
        crops: {
            type: Array,
            default: () => []
        },
        money: {
            type: Number,
            default: 0
        },
        weekCount: {
            type: Number,
            default: 1
        },
        totalExp: {
            type: Number,
            default: 0
        }
    },
    computed: {

    },
    methods: {
        openSettings() {
            this.showSettings = true;
        },
        closeSettings() {
            this.showSettings = false;
        }
    },
    template: `
         <section>
            <div class="gameBackground">
                <div class="top-options">
                    <week-holder :week-image="config.images.weekImage" :week-count="weekCount" :money="money"></week-holder>
                    <experience-bar :total-exp="totalExp"></experience-bar>
                    <div class="button-container">
                        <exit-game :exit-image="config.images.exitImage"></exit-game>
                        <settings-game :settings-image="config.images.settingsImage" :openSettings="openSettings" />
                    </div>
                </div>
                <!--Section with the elements from the middle-->
              <section class="middle-section">
                    <plant-area :seed-bed="config.images.seedBed" :crops="crops"></plant-area>
                    <div>
                        <inventory :inventory-image="config.images.inventoryImage"></inventory>
                        <missions :mission-table="config.images.missionTable"></missions>
                    </div>

                    <plant-area :seed-bed="config.images.seedBed" :crops="crops"></plant-area>
                </section>
                <section>
                    <div class="actions-container">
                        <store :store-icon="config.images.storeIcon"></store>
                        <seeds :seed-icon="config.images.seedIcon"></seeds>
                        <tools :tools-icon="config.images.toolsIcon"></tools>
                    </div>
                </section>
                

            </div>
        </section>
        <div class="modal-overlay" v-if="showSettings" @click.self="closeSettings">
            <div >
                <settings/>
                <button class="close-button" @click="closeSettings">cerrar</button>
            </div>
        </div>
    ` 
}