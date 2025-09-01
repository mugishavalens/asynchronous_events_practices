async function racePromises(promises) {
    try {
        const result = await Promise.race(promises);
        return result;
    } catch (error) {
        throw error;
    }
}

const p1 = new Promise((resolve) => setTimeout(() => resolve("First resolved!"), 3000));
const p2 = new Promise((resolve, reject) => setTimeout(() => reject("Second rejected!"), 1000));
const p3 = new Promise((resolve) => setTimeout(() => resolve("Third resolved!"), 2000));

racePromises([p1, p2, p3])
    .then(result => console.log("Winner:", result))
    .catch(error => console.log("Error:", error));
