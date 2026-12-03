class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const len = temperatures.length;
        const stack = [];
        const result = new Array(len).fill(0);
        for (let i = 0; i < len; i++) {
            const temp = temperatures[i];
            while(stack.length > 0 && temp > stack[stack.length - 1][0]) {
                const [stackTemp, stackIdx] = stack.pop();
                result[stackIdx] = i - stackIdx;
            }   
            
            stack.push([temp, i]);
        }

        return result;
    }
}
