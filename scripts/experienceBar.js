app.component( 'experience-bar',{
    props:{
        totalExp:{
            type: Number,
            required: true
        }
    },
    computed:{
        showExp(){
            return `EXP: ${this.totalExp}`;
        }
    },
    methods:{
        //Increase exp
    },
    template: /*html*/`
        <div class="exp-bar"><h2>{{showExp}}/100</h2></div>
    `
})