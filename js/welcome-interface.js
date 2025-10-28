app.component('welcome-interface', {
    props: {
    },

    // Datos que cambian con base a otros datos
    computed: {

    },
    // Metodos o acciones
    mothods: {
        onPlay() {
            console.log("click play");
        },
        onSettings() {
            console.log("click ssettings");
        },
        onLogout() {
            console.log("click log out");
        }
    },
    // Lo que se le muestra al usuario
    template: /*html*/`
        <div class="color-background aligned-main-page">
            
            <div  class="ghost-image">
                <h1 class="text-main-title title-main">WELCOME</h1>
            </div>
            <div class="buttons">
                <button-welcome-interface class="big" name="Play" :onClick="onPlay"/>
                <button-welcome-interface name="Settings" :onClick="onSettings"/>
                <button-welcome-interface name="Logout" :onClick="onLogout"/>
            </div>
            <div class="aligned-icons">
                <div class="icon-pumpkin"> </div>
                <div class="icon-bag"> </div>
            </div>  
            
        </div>
        
    `
});