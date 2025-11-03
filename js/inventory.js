app.component('inventory',{
    props:{
        inventoryImage:{
            type: String,
            required: true
        }
    },
    components:{

    },
    methods:{

    },
    template: /*html*/`
        <div><button class="farmStyle btn-no-decoration"><img v-bind:src="inventoryImage"></button></div>
    `
})