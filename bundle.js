/**
 * A data structure that takes in an array of items. Items are drawn out in a random order.
 * 
 * @template T
 */
class Bundle {
    /**
     * @type {Array<T>}
     */
    #items;

    /**
     * 
     * @param {Array<T> | undefined} items 
     */
    constructor(items) {
        this.#items = items || [];
        this.#shuffle();
    }

    /**
     * Generates a random number between min (inclusive) and max (exclusive).
     * 
     * @param {number} min 
     * @param {number} max 
     * @returns 
     */
    #randomInteger(min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    }

    /**
     * Shuffles all the items in the data structure into a random order.
     */
    #shuffle() {
        let temp = JSON.parse(JSON.stringify(this.#items));
        
        for (let i = 0; i < this.items.length; i++) {
            let indexToMove = this.#randomInteger(0, temp.length);
            this.#items[i] = temp[indexToMove];
            temp.splice(indexToMove, 1);
        }
    }

    /**
     * Replaces the items in the bundle with the input items.
     * 
     * @param {Array<T>} items 
     */
    fill(items) {
        this.#items = items;
    }

    /**
     * Returns a random item from the bundle.
     * 
     * @returns {T | undefined}
     */
    draw() {
        if (this.size === 0) {
            throw "No items left in bundle.";
        }

        return this.#items.pop();
    }

    /**
     * Returns the items in the bundles.
     * 
     * @returns {Array<T>}
     */
    get items() {
        return this.#items;
    }

    /**
     * Returns the number of items in the bundle.
     * 
     * @returns {number}
     */
    get size() {
        return this.#items.length;
    }

    /**
     * Empties the bundle.
     */
    empty() {
        this.#items = [];
    }
}