
app.component('WeekHolder', {
    props: {
        weekImage: {
            type: String,
            required: true,
        },
        weekCount: {
            type: Number,
            required: true,
        },
        money: {
            type: Number,
            required: true
        }
    },
    // Computed properties for dynamic display of the week count
    computed: {
        displayWeek() {
            return `${this.weekCount}`;
        }
    },
    methods: {

    },
    template: /*html*/`
            <div>
            <img v-bind:src="weekImage" alt="Current week" class="icon-size">
            <h2>Money: {{money}}</h2>
            </div>
            
    `
});