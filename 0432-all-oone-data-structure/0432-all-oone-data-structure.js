
var AllOne = function() {
    this.keyMap = new Map();

    this.head = {
        count: 0,
        keys: new Set(),
        prev: null,
        next: null
    };

    this.tail = {
        count: Infinity,
        keys: new Set(),
        prev: this.head,
        next: null
    };

    this.head.next = this.tail;
};

AllOne.prototype.insertAfter = function(node, newNode) {
    newNode.prev = node;
    newNode.next = node.next;

    node.next.prev = newNode;
    node.next = newNode;
};

AllOne.prototype.removeNode = function(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
};

AllOne.prototype.inc = function(key) {
    if (!this.keyMap.has(key)) {
        let first = this.head.next;

        if (first === this.tail || first.count !== 1) {
            const newNode = {
                count: 1,
                keys: new Set(),
                prev: null,
                next: null
            };

            this.insertAfter(this.head, newNode);
            first = newNode;
        }

        first.keys.add(key);
        this.keyMap.set(key, first);
        return;
    }

    const current = this.keyMap.get(key);
    const next = current.next;
    const newCount = current.count + 1;

    let target = next;

    if (next === this.tail || next.count !== newCount) {
        target = {
            count: newCount,
            keys: new Set(),
            prev: null,
            next: null
        };

        this.insertAfter(current, target);
    }

    current.keys.delete(key);
    target.keys.add(key);
    this.keyMap.set(key, target);

    if (current.keys.size === 0) {
        this.removeNode(current);
    }
};

AllOne.prototype.dec = function(key) {
    const current = this.keyMap.get(key);

    if (current.count === 1) {
        current.keys.delete(key);
        this.keyMap.delete(key);

        if (current.keys.size === 0) {
            this.removeNode(current);
        }

        return;
    }

    const prev = current.prev;
    const newCount = current.count - 1;

    let target = prev;

    if (prev === this.head || prev.count !== newCount) {
        target = {
            count: newCount,
            keys: new Set(),
            prev: null,
            next: null
        };

        this.insertAfter(prev, target);
    }

    current.keys.delete(key);
    target.keys.add(key);
    this.keyMap.set(key, target);

    if (current.keys.size === 0) {
        this.removeNode(current);
    }
};

AllOne.prototype.getMaxKey = function() {
    if (this.head.next === this.tail) {
        return "";
    }

    return this.tail.prev.keys.values().next().value;
};

AllOne.prototype.getMinKey = function() {
    if (this.head.next === this.tail) {
        return "";
    }

    return this.head.next.keys.values().next().value;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna