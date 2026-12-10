class User {
    #username;
    #APIId;

    constructor(username, APIId) {
        this.setUsername(username);
        this.setAPIId(APIId);
    }

    setUsername(username) {
        var hibas = false
        if (username.length < 0 || username.length > 20) hibas = true;
        else {
            for (let i = 0; i < username.length; i++) {
                if ((username[i] < 'a' || username[i] > 'z') && (username[i] < 'A' || username[i] > 'Z') && (username[i] < '0' || username[i] > '9')) {
                    hibas = true;
                }
            }
        }
        if (!hibas) {
            this.#username = username;
            return true;
        }
        return false;
    }

    setAPIId(APIId) {
        var hibas = false
        if (APIId.length < 6) hibas = true;
        if (!hibas) {
            this.#APIId = APIId;
            return true;
        }
        return false;
    }

    getUsername() {
        return this.#username;
    }

    getAPIId() {
        return this.#APIId;
    }

    toString() {
        return `{${this.getUsername()};${this.getAPIId()}}`
    }

    toJSON() {
        return { username: this.#username, APIId: this.#APIId };
    }
}