class User {
    #username;
    #APIId;

    constructor(username, APIId) {
        this.setUsername(username);
        this.setAPIId(APIId);
    }

    setUsername(username) {
        var wrong = false
        if (username.length < 0 || username.length > 20) wrong = true;
        else {
            for (let i = 0; i < username.length; i++) {
                if ((username[i] < 'a' || username[i] > 'z') && (username[i] < 'A' || username[i] > 'Z') && (username[i] < '0' || username[i] > '9')) {
                    wrong = true;
                }
            }
        }
        if (!wrong) {
            this.#username = username;
            
        }
        else {
            this.#username = `user${Math.floor(99999 + Math.random() * 99999)}`
        }

    }

    setAPIId(APIId) {
        var wrong = false
        if (APIId.length < 6) wrong = true;
        if (!wrong) {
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