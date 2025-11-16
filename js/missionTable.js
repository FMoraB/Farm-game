app.component('missions', {
    data() {
        return {
            selectedCard: null
        }
    },
    props: {
    },
    computed: {

    },
    methods: {
        openModal(index) {
            this.selectedCard = index;
        },
        closeModal() {
            this.selectedCard = null;
        }
    },
    template: /*HTML*/`
     
        <div class="content-table">
            <div v-if="selectedCard !== null" class="modal-overlay">
                <div class="modal-card">
                    <h2>Tarjeta {{ selectedCard + 1 }}</h2>
                    <p>Contenido personalizado de la tarjeta.</p>
                    <button @click="closeModal" class="close-button">Cerrar</button>
                </div>
            </div>
             <div class="cards-table">
                <div v-for="i in 8" class="card-mission" @click="openModal(i-1)">
                    <div class="btn-cards">
                    </div>
                </div>
           </div>
        </div>
        
    `
});