class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const struct = new Map();

        let ans = 0;
        let left = 0;
        for(let i = 0; i < s.length; i++){

            if (struct.has(s[i]) && left <= struct.get(s[i])){

                left = struct.get(s[i]) + 1;
            }
            struct.set(s[i], i);
            ans = Math.max(ans, i - left + 1);
            // console.log(ans);
        }

        return ans;
    }
}
