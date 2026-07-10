function getArr() {
   const arr1 = new Set(
        Array.from({ length: 30 }, () => Math.floor(Math.random() * 100)),
    );
   const arr2 = new Set(
        Array.from({ length: 30 }, () => Math.floor(Math.random() * 100)),
    );

    return [...arr1].filter((elem) => arr2.has(elem));
}

console.log(getArr());