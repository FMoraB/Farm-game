app.component('register', {
    props: {
        users: {
            type: Array,
            required: true
        },
        newUser: {
            type: Object,
            default: null
        }

    },
    computed: {

    },
    methods: {
        registerUser() {
            this.$emit('register-user');
        },
        findGmail(gmail) {
            this.$emit('find-gmail', gmail);
        }
    },
    template: /*html*/`
    <div class="login-bg">
            <div class="login-section">
                <div class="ghost">
                    <h2 class="padding-top">REGISTRO</h2>
                </div>
                <div class="login-options">
                    <div class="login-options">
                        <label>GMAIL:</label>
                        <input class="text-input" type="email" id="gmail" v-model="newUser.gmail">
                    </div>
                    <div class="login-options">
                        <label>PASSWORD:</label>
                        <input class="text-input" type="password" id="password" v-model="newUser.password">
                    </div>
                </div>
                <div class="center">
                    <button class="user-button" @click="registerUser">REGISTER</button>
                    <p>LOGIN NOW</p>
                </div>
                <p v-if="currentUser">Usuario actual: {{ currentUser.gmail }}</p>
            </div>
    </div>
`
});