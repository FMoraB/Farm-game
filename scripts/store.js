app.component('store',{
    props:{
        storeIcon:{
            type: String,
            required: true
        }
    },
    computed:{

    },
    methods:{

    },
    template: /*html*/`
        <div class=new-container>
            <button class="icon-decoration" data-position="left"><img v-bind:src="storeIcon" alt="Store Icon" class="icon-style"></button>
        </div>
        
    `
})