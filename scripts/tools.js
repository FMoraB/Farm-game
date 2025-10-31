app.component('tools',{
    props:{
        toolsIcon:{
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
            <button class="icon-decoration" data-position="right"><img v-bind:src="toolsIcon" alt="Tools Icon" class="icon-style"></button>
        </div>
    `
})