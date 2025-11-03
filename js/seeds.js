app.component('seeds',{
    props:{
        seedIcon:{
            type: String,
            required: true
        }
    },
    computed:{

    },
    methods:{
    },
    template: /*html*/`
        <div>
            <button class="icon-decoration"><img v-bind:src="seedIcon" alt="Seed Icon" class="icon-style"></button>
        </div>
        `
})