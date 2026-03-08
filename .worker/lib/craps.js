"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulateCraps = simulateCraps;
function rollDie() {
    return Math.floor(Math.random() * 6) + 1;
}
function rollTwoDice() {
    return rollDie() + rollDie();
}
function playSingleGame(rollFrequencies) {
    let rollCount = 0;
    const firstRoll = rollTwoDice();
    rollFrequencies[firstRoll]++;
    rollCount++;
    if (firstRoll === 2 || firstRoll === 3 || firstRoll === 12) {
        return { didWin: false, rollCount };
    }
    if (firstRoll === 7 || firstRoll === 11) {
        return { didWin: true, rollCount };
    }
    const point = firstRoll;
    while (true) {
        const nextRoll = rollTwoDice();
        rollFrequencies[nextRoll]++;
        rollCount++;
        if (nextRoll === point) {
            return { didWin: true, rollCount };
        }
        if (nextRoll === 7) {
            return { didWin: false, rollCount };
        }
    }
}
function simulateCraps(numberOfGames) {
    let totalRolls = 0;
    let highestNumberOfRolls = 0;
    let lowestNumberOfRolls = Number.MAX_SAFE_INTEGER;
    let numberOfWins = 0;
    let numberOfLosses = 0;
    const rollFrequencies = Array(13).fill(0);
    for (let i = 0; i < numberOfGames; i++) {
        const game = playSingleGame(rollFrequencies);
        totalRolls += game.rollCount;
        highestNumberOfRolls = Math.max(highestNumberOfRolls, game.rollCount);
        lowestNumberOfRolls = Math.min(lowestNumberOfRolls, game.rollCount);
        if (game.didWin) {
            numberOfWins++;
        }
        else {
            numberOfLosses++;
        }
    }
    let mostCommonRoll = 2;
    for (let roll = 3; roll <= 12; roll++) {
        if (rollFrequencies[roll] > rollFrequencies[mostCommonRoll]) {
            mostCommonRoll = roll;
        }
    }
    return {
        totalGames: numberOfGames,
        averageRollsPerGame: totalRolls / numberOfGames,
        highestNumberOfRolls,
        lowestNumberOfRolls,
        mostCommonRoll,
        averageWinningPercentage: (numberOfWins / numberOfGames) * 100,
        numberOfWins,
        numberOfLosses,
    };
}
