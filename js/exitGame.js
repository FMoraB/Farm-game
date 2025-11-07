app.component('exit-game',{
    props:{
        exitImage:{
            type: String,
            required: true
        }
    },
    computed:{
        //No properties are required for now
    },
    methods:{
        clickExit(){
            this.$router.push('/');
        }
    },
    template:/*html*/`
        <button class="btn-no-decoration"><img v-bind:src="exitImage" alt="exit game button" class="top-buttons" @click="clickExit"></button>
    `
})