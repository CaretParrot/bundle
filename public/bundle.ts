/**
 * A data structure that takes in an array of items. Items are drawn out in a random order.
 */
export class Bundle<T> {
    #items;

    constructor(items: T[]) {
        this.#items = items || [];
        this.#shuffle();
    }

    /**
     * Generates a random number between min (inclusive) and max (exclusive).
     */
    #randomInteger(min: number, max: number) {
        return Math.floor(Math.random() * (max - min)) + min;
    }

    /**
     * Shuffles all the items in the data structure into a random order.
     */
    #shuffle() {
        let temp: T[] = JSON.parse(JSON.stringify(this.#items));

        for (let i = 0; i < this.items.length; i++) {
            let indexToMove = this.#randomInteger(0, temp.length);
            this.#items[i] = temp[indexToMove];
            temp.splice(indexToMove, 1);
        }
    }

    /**
     * Replaces the items in the bundle with the input items.
     */
    fill(items: T[]) {
        this.#items = items;
        this.#shuffle();
    }

    /**
     * Returns a random item from the bundle.
     */
    draw() {
        if (this.size === 0) {
            throw "No items left in bundle.";
        }

        return this.#items.pop();
    }

    /**
     * Returns the items in the bundles.
     */
    get items(): Array<T> {
        return this.#items;
    }

    /**
     * Returns the number of items in the bundle.
     */
    get size(): number {
        return this.#items.length;
    }

    /**
     * Empties the bundle.
     */
    empty() {
        this.#items = [];
    }

    add(item: T) {
        this.#items.splice(this.#randomInteger(0, this.size), 0, item);
    }
}
