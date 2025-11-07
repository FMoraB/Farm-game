app.component('settings-game', {
    props: {
        settingsImage: {
            type: String,
            required: true
        },
        openSettings: {
            type: Function,
            required: true
        }
    },
    
    computed: {
        //No properties are required for now
    },
    methods: {

    },
    template:/*html*/`
        <button class="btn-no-decoration">
        <img v-bind:src="settingsImage" alt="game settings button" class="top-buttons" @click="openSettings">
        </button>
    `
})