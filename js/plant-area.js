app.component('plant-area', {
    components:{
        config:config
    },
    props: {
        seedBed: {
            type: String,
            required: true,
            
        },
        crops:{
            type: Array,
            required: false,
            default: () => []
        }
    },
    components: {
    },
    methods: {
        fillArray(){
            for(let i=0; i<6; i++){
                this.crops.push(this.seedBed);
            }
        }
    },
    mounted() {
        if (Array.isArray(this.crops) && this.crops.length === 0) {
            this.fillArray();
        }
    },
    template: /*html*/`
        <ul class="plant-area">
            <li v-for="crop in crops">
                <img :src="crop" alt="planted crop" class="ground-style">
            </li>
        </ul>
    `
})