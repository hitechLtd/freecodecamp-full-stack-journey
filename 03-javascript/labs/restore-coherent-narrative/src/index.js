import shuffledFragments from "../data/fragments.js";

function compactFragment(fragment) {
    const newArr = [];
    let removedCount = 0;
    for(let i = 0; i < fragment.length; i++) {
        if(fragment[i] !== undefined) {
            newArr.push(fragment[i])
        } else{
            removedCount++;
        }
    }
    if(removedCount > 0) {
        console.log(`[COMPACTED] removed ${removedCount} elements`)
    }
    return newArr;
}
export default compactFragment;