export default function textAnimation(word = ["NodeJs"], setAnimations) {
    // const word = ["Mathematician", "Fullstack web Developer", "Developer"]
    let animate = "";
    let array_index = 0;
    let word_index = 0;
    let skipExcution = 1;
    let reverseTyping = false;
    const interval_id = setInterval(() => {
        if (word.length == array_index + 1) array_index = 0;
        if (animate.length == word[array_index].length) {
            reverseTyping = true;
        }
        if (!reverseTyping) {
            skipExcution = skipExcution - 1;
            if (skipExcution <= -1) skipExcution = 2;
            if (skipExcution) return;
            animate += word[array_index][word_index];
            setAnimations(animate);
            word_index++;
        } else {
            animate = word[array_index].slice(0, animate.length - 1);
            setAnimations(animate);
            if (animate.length == 0) {
                reverseTyping = false;
                word_index = 0;
                array_index++;
            }
        };

    }, 100);
};