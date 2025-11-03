app.component('button-settings', {
    props: {
        onClick: {
            type: Function,
            required: true
        },
        icon: {
            type: String,
            required: true
        }
    },
    computed: {
        isIcon() {
            if (this.icon === "backgroundSound") {
                return config.images.soundButton;
            }else{
                return config.images.musicButton;
            }
        }
    },
    template: `
        <button class="button-music" :onClick="onClick">
            <img class=image-button-settings :src="isIcon"></img>
        </button>
    `
});