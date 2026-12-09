class User {
    #username;
    #password;

    constructor(username, password) {

    }

    setUsername(username) {
        var hibas = false
        if (username.length < 3 || username.length > 20) hibas = true;
        else {
            for (let i = 0; i < username.length; i++) {
                if ((username[i] > 'a' && username[i] < 'z') || (username[i] > 'A' && username[i] < 'Z')) {
                    hibas = true;
                }
            }
        }
        if (!hibas) {
            this.#username = username;
            return true;
        }
        this.#username = "Anonymus"
        return false;
    }

    setPassword(password) {
        var hibas = false
        if (password.length < 6) hibas = true;
        else {
            for (let i = 0; i < password.length; i++) {
                if ((password[i] > 'a' && password[i] < 'z') || (password[i] > 'A' && password[i] < 'Z')) {
                    hibas = true;
                }
            }
        }
        if (!hibas) {
            this.#username = username;
            return true;
        }
        this.#username = "Anonymus"
        return false;
    }
}