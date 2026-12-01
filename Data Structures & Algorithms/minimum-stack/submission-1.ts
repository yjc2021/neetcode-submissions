class MinStack {
    private min;
    private stack;
    constructor() {
        this.min = Infinity;
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        if(this.stack.length === 0) {
            this.stack.push(0);
            this.min = val;
        } else {
            this.stack.push(val - this.min);
            if(this.min > val) this.min = val;
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        if(this.stack.length === 0) return;
        const top = this.stack.pop();
        if(top < 0) this.min -= top;
    }

    /**
     * @return {number}
     */
    top(): number {
        const top = this.stack[this.stack.length - 1]
        return top < 0 ? this.min : top + this.min;
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min;
    }
}
