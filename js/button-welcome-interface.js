app.component('button-welcome-interface',{
    props:{
        onClick:{
            type: Function,
            required: true
        },
        name:{
            type: String,
            required: true
        }
    },
    computed:{
        
    },
    template:`
        <button class="button bold button-text-welcome" :onClick="onClick">{{name}}</button>
    `
});