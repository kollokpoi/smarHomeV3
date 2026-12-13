export function getBestCommand(voiceCommands, words) {
    let bestMatch = null;
    let bestScore = 0;

    for (const cmd of voiceCommands) {
        const cmdWords = cmd.text.toLowerCase().split(/\s+/);
        let matches = 0;

        for (const word of words) {
            if (cmdWords.some((cw) => cw.includes(word) || word.includes(cw))) {
                matches++;
            }
        }

        const score = matches / Math.max(words.length, cmdWords.length);

        if (score > bestScore && score >= 0.5) {
            // порог 50%
            bestScore = score;
            bestMatch = cmd;
        }
    }
    return bestMatch;
}