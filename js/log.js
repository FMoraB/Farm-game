app.component('log', {
    props: {
        loggedInUser: {
            type: Object,
            default: null
        },
        users: {
            type: Array,
            required: true
        },
        currentUser: {
            type: Object,
            default: null
        }
    },
    computed: {

    },
    methods: {
        findUser(gmail) {
            this.$emit('find-user', gmail);
        },
        validUser(user) {
            this.$emit('valid-user', user);
        },
        showCurrentUser(user) {
            this.$emit('show-current-user', user);
        },
        logOut() {
            this.$emit('log-out');
        },
        logIn() {
            this.$emit('log-in');
        }
    },
    template: /*html*/`
        <div class="login-bg">
            <div class="login-section">
                <div class="ghost">
                    <h2 class="padding-top">LOGIN</h2>
                </div>
                <div class="login-options">
                    <div class="login-options">
                        <label>GMAIL:</label>
                        <input class="text-input" type="email" id="gmail" v-model="loggedInUser.gmail">
                    </div>
                    <div class="login-options">
                        <label>PASSWORD:</label>
                        <input class="text-input" type="password" id="password" v-model="loggedInUser.password"
                            >
                    </div>
                </div>
                <div class="center">
                    <button class="user-button" @click="logIn">LOG IN</button>
                    <p>REGISTER NOW</p>
                </div>
                <p v-if="currentUser">Usuario actual: {{ currentUser.gmail }}</p>
                
            </div>
        </div>
`
});