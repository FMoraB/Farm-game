app.component('missions', {
    props: {
        missionTable: {
            type: String,
            required: true
        }
    },
    computed: {

    },
    methods: {

    },
    template: /*html*/`
    <div class="align-table">
        <button class='btn-no-decoration'><img v-bind:src="missionTable" alt="Missions Table button" class='table-img'></button>
    </div>
    `
})