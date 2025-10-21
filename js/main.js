
const app = Vue.createApp({
    data() {
        return {
            users: [],
            currentUser: null,
            loggedInUser: {},
            newUser: {},
        }
    },
    computed: {

    },
    methods: {
        registerUser() {
            if (!this.findGmail(this.newUser.gmail)) {
                const userCopy = {
                    gmail: this.newUser.gmail,
                    password: this.newUser.password,
                }
                this.users.push(userCopy);
                this.newUser.gmail = "";
                this.newUser.password = "";
            }
        },
        findUser(gmail) {
            for (let i = 0; i < this.users.length; i++) {
                if (this.users[i].gmail === gmail) {
                    let foundUser = this.users[i];
                    return foundUser;
                }
            };
            return null;
        },
        validUser(user) {
            {
                let foundUser = this.findUser(user.gmail);
                if (foundUser.gmail === user.gmail && foundUser.password === user.password) {
                    return true;
                }
                return false;
            }
        },
        showCurrentUser(user) {
            this.currentUser = user;
        },
        findGmail(gmail) {
            let foundUser = null;
            for (let i = 0; i < this.users.length; i++) {
                if (this.users[i].gmail === gmail) {
                    return true;
                }
            }
            return false;
        },
        logOut(){
            this.showCurrentUser(null);
        },
        logIn(){
            if(this.validUser(this.loggedInUser)){
            this.showCurrentUser(this.loggedInUser);
            }
        }
    },
    mounted() {

    }
}

);