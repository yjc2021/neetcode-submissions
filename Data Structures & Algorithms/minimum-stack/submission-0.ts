class MinStack {
    private stack;
    private minStack;
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val);
        const stackSize = this.minStack.length;
        val = Math.min(val, stackSize === 0 ? val : this.minStack[stackSize - 1]);
        this.minStack.push(val);
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.minStack.pop();
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}
