const prompt = require('prompt-sync')();

const ROLL_MIN = 1;

const placeBet = () => {
    while (true) {
        const bet = parseFloat(prompt('Enter your bet: '));
        if (isNaN(bet) || bet <= ROLL_MIN) {
            console.log('Invalid bet');
        } else {
            return bet;
        }
    }
}

const rollDice = (balance) => {
    console.log("...rolling dice with " + balance)
    const diceRoll = Math.floor(Math.random() * (balance - ROLL_MIN) + 1);
    balance -= diceRoll;
    return balance;
}

const game = () => {
    let bet = placeBet();

    while (true) {
        bet = rollDice(bet);
        console.log("You rolled a " + bet)
        if (bet <= ROLL_MIN) {
            console.log("You died!");
            break;
        }

        prompt('Roll again! ');
    }
}

game();