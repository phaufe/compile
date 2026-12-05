let cards = [
    {
        protocol: "Ambush",
        value: 0,
        top: "",
        middle: "Draw 3 cards. Flip 1 of your face-down cards.",
        bottom: "",
        keywords: {
            draw: true,
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Ambush",
        value: 1,
        top: "",
        middle: "Flip all of your other cards with a value of 0 and 1. Draw 1 card for each card flipped.",
        bottom: "",
        keywords: {
            flip: true,
            draw: true,
        }
    },
    {
        protocol: "Ambush",
        value: 2,
        top: "",
        middle: "Shift your lowest value covered card.",
        bottom: "",
        keywords: {
            shift: true,
            covered: true,
        }
    },
    {
        protocol: "Ambush",
        value: 3,
        top: "",
        middle: "Flip your opponent´s highest value face-up covered card.",
        bottom: "",
        keywords: {
            flip: true,
            faceup: true,
            covered: true,
        }
    },
    {
        protocol: "Ambush",
        value: 4,
        top: "",
        middle: "Draw 1 card if you have an uncovered face-down card.",
        bottom: "",
        keywords: {
            draw: true,
            uncovered: true,
            facedown: true,
        }
    },      
    {
        protocol: "Ambush",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Apathy",
        value: 0,
        top: "Your total value in this line is increased by 1 for each face-down card in this line.",
        middle: "",
        bottom: "",
        keywords: {
            facedown: true,
        },
    },
    {
        protocol: "Apathy",
        value: 1,
        top: "",
        middle: "Flip all other face-up cards in this line.",
        bottom: "",
        keywords: {
            flip: true,
        },
    },
    {
        protocol: "Apathy",
        value: 2,
        top: "Ignore all middle commands of cards in this line.",
        middle: "",
        bottom: "<div><span class='emphasis'>When this card would be covered:</span> First, flip this card.</div>",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Apathy",
        value: 3,
        top: "",
        middle: "Flip 1 of your opponent´s face-up cards.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Apathy",
        value: 4,
        top: "",
        middle: "You may flip 1 of your face-up covered cards.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Apathy",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 0,
        top: "",
        middle: "Put 1 of your opponent´s covered or uncovered face-down cards into your hand.",
        bottom: "",
        keywords: {
            facedown: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 1,
        top: "",
        middle: "Discard 1 card. Refresh.",
        bottom: "<div><span class='emphasis'>After a player refreshes:</span> Draw the top card of your opponent´s deck. Discard 1 card into their trash.</div>",
        keywords: {
            discard: true,
            refresh: true,
            draw: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 2,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Play the top card of your opponent´s deck face down in this stack.  </div>",
        keywords: {
            facedown: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 4,
        top: "",
        middle: "Draw the top card of your opponent´s deck. Your opponent draws the top card of your deck.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Assimilation",
        value: 6,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Play the top card of your deck face-down on your opponent´s side.</div>",
        keywords: {
        }
    },
    {
        protocol: "Chaos",
        value: 0,
        top: "",
        middle: "In each line, flip 1 covered card.",
        bottom: "<div><span class='emphasis'>Start:</span> Draw the top card of your opponent´s deck. Your opponent draws the top card of your deck.</div>",
        keywords: {
            flip: true,
            draw: true,
        }
    },
    {
        protocol: "Chaos",
        value: 1,
        top: "",
        middle: "Rearrange your protocols. Rearrange your opponent´s protocols.",
        bottom: "",
        keywords: {
            rearrange: true,
        }
    },
    {
        protocol: "Chaos",
        value: 2,
        top: "",
        middle: "Shift 1 of your covered cards.",
        bottom: "",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Chaos",
        value: 3,
        top: "",
        middle: "",
        bottom: "This card may be played without matching protocols.",
        keywords: {
            play: true,
        }
    },
    {
        protocol: "Chaos",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Discard your hand. Draw that many cards.</div>",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Chaos",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Clarity",
        value: 0,
        top: "Your total value in this line is increased by 1 for each card in your hand.",
        middle: "",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Clarity",
        value: 1,
        top: "<div><span class='emphasis'>Start:</span> Reveal the top card of your deck. You may discard the top card of your deck.</div>",
        middle: "Your opponent reveals their hand.",
        bottom: "<div><span class='emphasis'>When this card would be covered:</span> First, draw 3 cards.</div>",
        keywords: {
            discard: true,
            reveal: true,
            draw: true,
        }
    },
    {
        protocol: "Clarity",
        value: 2,
        top: "",
        middle: "Reveal your deck. Draw 1 card with a value of 1 revealed this way. Shuffle your deck. Play 1 card with a value of 1.",
        bottom: "",
        keywords: {
            reveal: true,
            draw: true,
            play: true,
        }
    },    {
        protocol: "Clarity",
        value: 3,
        top: "",
        middle: "Reveal your deck. Draw 1 card with a value of 5 revealed this way. Shuffle your deck.",
        bottom: "",
        keywords: {
            reveal: true,
            draw: true,
        }
    },
    {
        protocol: "Clarity",
        value: 4,
        top: "",
        middle: "You may shuffle your trash into your deck.",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Clarity",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Corruption",
        value: 0,
        top: "<div><span class='emphasis'>Start:</span> Flip 1 face-up covered or uncovered card in this stack other than this card.</div>",
        middle: "",
        bottom: "You may play this card in any line on either player's side.",
        keywords: {
            flip: true,
            play: true,
        }
    },
    {
        protocol: "Corruption",
        value: 1,
        top: "",
        middle: "Return 1 card.",
        bottom: "<div><span class='emphasis'>When a card would be returned to your opponent´s hand:</span> Put that card on top of their deck face-down instead.</div>",
        keywords: {
            return: true,
        }
    },
    {
        protocol: "Corruption",
        value: 2,
        top: "<div><span class='emphasis'>After you discard cards:</span> Your opponent discards 1 card.</div>",
        middle: "Draw 1 card. Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Corruption",
        value: 3,
        top: "",
        middle: "You may flip 1 face-up covered card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Corruption",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
     {
        protocol: "Corruption",
        value: 6,
        top: "<div><span class='emphasis'>End:</span> Either discard 1 card or delete this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            discard: true,
            delete: true,
        }
    },   
    {
        protocol: "Courage",
        value: 0,
        top: "<div><span class='emphasis'>Start:</span> If you have no cards in hand, draw 1 card.</div>",
        middle: "Draw 1 card.",
        bottom: "<div><span class='emphasis'>End:</span> You may discard 1 card. If you do, your opponent discards 1 card.</div>",
        keywords: {
            draw: true,
            discard: true,
        }
    },
    {
        protocol: "Courage",
        value: 1,
        top: "",
        middle: "Delete 1 of your opponent´s cards in a line where they have a highter total value than you do",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Courage",
        value: 2,
        top: "",
        middle: "Draw 1 card.",
        bottom: "<div><span class='emphasis'>End:</span> If your opponent has a highter total value than you do in this line, draw 1 card.</div>",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Courage",
        value: 3,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> You may shift this card to the line where your opponent has their highest total value.</div> ",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Courage",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
     {
        protocol: "Courage",
        value: 6,
        top: "<div><span class='emphasis'>End:</span> If your opponent has a higher value in this line than you do, flip this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
        }
    },   
    {
        protocol: "Darkness",
        value: 0,
        top: "",
        middle: "Draw 3 cards. Shift 1 of your opponent´s covered cards.",
        bottom: "",
        keywords: {
            draw: true,
            shift: true,
        }
    },
    {
        protocol: "Darkness",
        value: 1,
        top: "",
        middle: "Flip 1 of your opponent´s cards. You may shift that card.",
        bottom: "",
        keywords: {
            flip: true,
            shift: true,
        }
    },
    {
        protocol: "Darkness",
        value: 2,
        top: "All face-down cards in this stack have a value of 4.",
        middle: "You may flip 1 covered card in this line.",
        bottom: "",
        keywords: {
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Darkness",
        value: 3,
        top: "",
        middle: "Play 1 card face-down in another line.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Darkness",
        value: 4,
        top: "",
        middle: "Shift 1 face-down card.",
        bottom: "",
        keywords: {
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Darkness",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Death",
        value: 0,
        top: "",
        middle: "Delete 1 card from each other line.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Death",
        value: 1,
        top: "<div><span class='emphasis'>Start:</span> You may draw 1 card. If you do, delete 1 other card. Then delete this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            delete: true,
            draw: true,
        }
    },
    {
        protocol: "Death",
        value: 2,
        top: "",
        middle: "Delete all cards in 1 line with values of 1 or 2.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Death",
        value: 3,
        top: "",
        middle: "Delete 1 face-down card.",
        bottom: "",
        keywords: {
            delete: true,
            facedown: true,
        }
    },
    {
        protocol: "Death",
        value: 4,
        top: "",
        middle: "Delete a card with a value of 0 or 1.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Death",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Diversity",
        value: 0,
        top: "",
        middle: "If there are 6 different protocols on cards in the field, flip the Diversity protocol to the compiled side.",
        bottom: "<div><span class='emphasis'>End:</span> You may play 1 non-Diversity card in this line.</div>",
        keywords: {
            compile: true,
        }
    },
    {
        protocol: "Diversity",
        value: 1,
        top: "",
        middle: "Shift 1 card. Draw cards equal to the number of different protocols in this line.",
        bottom: "",
        keywords: {
            shift: true,
            draw: true,
        }
    },
    {
        protocol: "Diversity",
        value: 3,
        top: "Your total value in this line is increased by 2 if there are any non-Diversity face-up cards in this stack.",
        middle: "",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Diversity",
        value: 4,
        top: "",
        middle: "Flip 1 card with a value less than the number of different protocols on cards in the field.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Diversity",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Diversity",
        value: 6,
        top: "<div><span class='emphasis'>End:</span> If there are not at least 3 different protocols on cards in the field, delete this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fear",
        value: 0,
        top: "During your turn, your opponent´s cards do not have middle commands.",
        middle: "Shift or flip 1 card.",
        bottom: "",
        keywords: {
            shift: true,
            flip: true,
        }
    },
    {
        protocol: "Envy",
        value: 0,
        top: "Your total value in this line is increased by the value of your opponent´s highest value card in this line.",
        middle: "",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Envy",
        value: 1,
        top: "",
        middle: "If your opponent has control, you may flip 1 card.",
        bottom: "<div><span class='emphasis'>Start:</span> If your opponent has control, gain control.</div>",
        keywords: {
            control: true,
            flip: true
        }
    },
    {
        protocol: "Envy",
        value: 2,
        top: "",
        middle: "Draw cards equal to the number of cards in your opponent´s hand.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Envy",
        value: 3,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After your opponent plays a card in this line:</span> Play the topo card of your deck face-down in this line.</div>",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Envy",
        value: 4,
        top: "",
        middle: "If your opponent has compiled more protocols than you do, flip 1 card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Envy",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fear",
        value: 1,
        top: "",
        middle: "Draw 2 cards. Your opponent discards their hand and draws the amount of cards discarded minus 1.",
        bottom: "",
        keywords: {
            draw: true,
            discard: true,
        }
    },
    {
        protocol: "Fear",
        value: 2,
        top: "",
        middle: "Return 1 of your opponent´s cards.",
        bottom: "",
        keywords: {
            return: true,
        }
    },
    {
        protocol: "Fear",
        value: 3,
        top: "",
        middle: "Shift 1 of your opponent´s covered or uncovered cards in this line.",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Fear",
        value: 4,
        top: "",
        middle: "Your opponent discards 1 random card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fear",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fire",
        value: 0,
        top: "",
        middle: "Flip 1 other card. Draw 2 cards.",
        bottom: "<div><span class='emphasis'>When this card would be covered:</span> First, draw 1 card.Then, flip 1 other card.</div>",
        keywords: {
            draw: true,
            flip: true,
        }
    },
    {
        protocol: "Fire",
        value: 1,
        top: "",
        middle: "Discard 1 card. If you do, delete 1 card.",
        bottom: "",
        keywords: {
            delete: true,
            discard: true,
        }
    },
    {
        protocol: "Fire",
        value: 2,
        top: "",
        middle: "Discard 1 card. If you do, return 1 card.",
        bottom: "",
        keywords: {
            discard: true,
            return: true,
        }
    },
    {
        protocol: "Fire",
        value: 3,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> You may discard 1 card. If you do, flip 1 card.</div>",
        keywords: {
            discard: true,
            flip: true,
        }
    },
    {
        protocol: "Fire",
        value: 4,
        top: "",
        middle: "Discard 1 or more cards. Draw the amount discarded plus 1.",
        bottom: "",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Fire",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Flexible",
        value: 0,
        top: "",
        middle: "Return or shift 1 card.",
        bottom: "",
        keywords: {
            return: true,
            shift: true,
        }
    },
    {
        protocol: "Flexible",
        value: 1,
        top: "",
        middle: "Flip or shift 1 of your cards.",
        bottom: "",
        keywords: {
            flip: true,
            shift: true,
        }
    },
    {
        protocol: "Flexible",
        value: 2,
        top: "<div><span class='emphasis'>End:</span> If this is covered by a face-down card, you may shift that card.</div>",
        middle: "Draw 1 card.",
        bottom: "",
        keywords: {
            facedown: true,
            shift: true,
            draw: true,
        }
    },
    {
        protocol: "Flexible",
        value: 3,
        top: "",
        middle: "Shift 1 of your opponent´s cards or swap 2 of your protocols.",
        bottom: "",
        keywords: {
            shift: true,
            swap: true,
        }
    },
    {
        protocol: "Flexible",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> You may draw 2 cards. If you did, flip this card.</div>",
        keywords: {
            draw: true,
            flip: true,
        }
    },
    {
        protocol: "Flexible",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 0,
        top: "<div><span class='emphasis'>Start:</span> If you have exactly 0 cards in hand, your opponent discards 2 cards.</div>",
        middle: "If you have exactly 0 cards in hand, your opponent discards 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 1,
        top: "",
        middle: "Flip each other face-up card. Swap your left stack with your right stack.",
        bottom: "",
        keywords: {
            flip: true,
            faceup: true,
            swap: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 2,
        top: "",
        middle: "If you have exactly 2 cards in hand, delete 1 of your opponent´s cards.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 3,
        top: "",
        middle: "Draw 1 card. Swap the positions of your left and right protocols.",
        bottom: "",
        keywords: {
            draw: true,
            swap: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 4,
        top: "",
        middle: "If you have exactly 4 cards in hand, draw 1 card.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Fulcrum",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 0,
        top: "<div><span class='emphasis'>After you clear cache:</span> Play the top card of your deck face-down.</div>",
        middle: "Return 1 other card. Draw 1 card.",
        bottom: "",
        keywords: {
            clearcache: true,
            play: true,
            return: true,
            draw: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 1,
        top: "",
        middle: "Draw 2 cards.",
        bottom: "<div><span class='emphasis'>After a player clears cache:</span> Delete 1 card.</div>",
        keywords: {
            draw: true,
            clearcache: true,
            delete: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 2,
        top: "",
        middle: "Draw cards equal to the number of cards in your hand.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 3,
        top: "<div><span class='emphasis'>End:</span> If this card is covered by a face-up card, delete that card.</div>",
        middle: "Draw 2 cards.",
        bottom: "",
        keywords: {
            faceup: true,
            delete: true,
            draw: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After you refresh:</span> Draw 1 card.</div>",
        keywords: {
            refresh: true,
            draw: true,
        }
    },
    {
        protocol: "Gluttony",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Gravity",
        value: 0,
        top: "",
        middle: "For every 2 cards in this line, play the top card of your deck face-down under this card.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Gravity",
        value: 1,
        top: "",
        middle: "Draw 2 cards. Shift 1 card either to or from this line.",
        bottom: "",
        keywords: {
            draw: true,
            shift: true,
        }
    },
    {
        protocol: "Gravity",
        value: 2,
        top: "",
        middle: "Flip 1 card. Shift that card to this line.",
        bottom: "",
        keywords: {
            flip: true,
            shift: true,
        }
    },
    {
        protocol: "Gravity",
        value: 4,
        top: "",
        middle: "Shift 1 face-down card to this line.",
        bottom: "",
        keywords: {
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Gravity",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Gravity",
        value: 6,
        top: "",
        middle: "Your opponent plays the top card of their deck face-down in this line.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Greed",
        value: 0,
        top: "",
        middle: "Discard your hand. Delete 1 card.",
        bottom: "<div><span class='emphasis'>After you delete cards:</span> Draw 1 card.</div>",
        keywords: {
            discard: true,
            delete: true,
            draw: true,
        }
    },
    {
        protocol: "Greed",
        value: 1,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Compile a line where you have at least 10 value and a higher total value that your opponent.</div>",
        keywords: {
            compile: true,
        }
    },
    {
        protocol: "Greed",
        value: 2,
        top: "",
        middle: "Your opponent discards 1 card.",
        bottom: "<div><span class='emphasis'>Start:</span> You may return 1 of your cards.</div>",
        keywords: {
            discard: true,
            return: true,
        }
    },
    {
        protocol: "Greed",
        value: 3,
        top: "",
        middle: "Shift 1 of your covered cards in this stack.",
        bottom: "",
        keywords: {
            shift: true,
            covered: true,
        }
    },
    {
        protocol: "Greed",
        value: 4,
        top: "",
        middle: "You may discard your hand. If you did, flip 1 card.",
        bottom: "",
        keywords: {
            discard: true,
            flip: true,
        }
    },
    {
        protocol: "Greed",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Hate",
        value: 0,
        top: "",
        middle: "Delete 1 card.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Hate",
        value: 1,
        top: "",
        middle: "Discard 3 cards. Delete 1 card. Delete 1 card.",
        bottom: "",
        keywords: {
            delete: true,
            discard: true,
        }
    },
    {
        protocol: "Hate",
        value: 2,
        top: "",
        middle: "Delete your highest value uncovered card. Delete your opponent´s highest value uncovered card.",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Hate",
        value: 3,
        top: "<div><span class='emphasis'>After you delete cards:</span> Draw 1 card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            draw: true,
            delete: true,
        }
    },
    {
        protocol: "Hate",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>When this card would be covered:</span> First, delete the lowest value covered card in this line.</div>",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Hate",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Ice",
        value: 1,
        top: "",
        middle: "You may shift this card.",
        bottom: "<div><span class='emphasis'>After your opponent plays a card in this line:</span> Your opponent discards 1 card.</div>",
        keywords: {
            shift: true,
            play: true,
            discard: true,
        }
    },
    {
        protocol: "Ice",
        value: 2,
        top: "",
        middle: "Shift 1 other card.",
        bottom: "",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Ice",
        value: 3,
        top: "<div><span class='emphasis'>End:</span> If this card is covered, you may shift it.</div>",
        middle: "",
        bottom: "",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Ice",
        value: 4,
        top: "",
        middle: "",
        bottom: "This card cannot be flipped.",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Ice",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Ice",
        value: 6,
        top: "If you have any cards in your hand, you cannot draw cards.",
        middle: "",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Inert",
        value: 0,
        top: "All other cards in this line have no top commands.",
        middle: "Flip 1 covered or uncovered face-up card in a different line.",
        bottom: "",
        keywords: {
            flip: true,
            covered: true,
            uncovered: true,
            faceup: true,
        }
    },
    {
        protocol: "Inert",
        value: 1,
        top: "",
        middle: "Your opponent discards 2 cards.",
        bottom: "All other cards in this line have no bottom command.",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Inert",
        value: 2,
        top: "",
        middle: "Flip all face-up cards in a line that have the highest value in that line.",
        bottom: "",
        keywords: {
            flip: true,
            faceup: true,
        }
    },
    {
        protocol: "Inert",
        value: 3,
        top: "",
        middle: "Play 1 card face-down in each other line. Your opponent plays 1 card face-down in this line.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Inert",
        value: 4,
        top: "",
        middle: "Discard your deck. Your opponent discards their deck.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Inert",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Life",
        value: 0,
        top: "<div><span class='emphasis'>End:</span> If this card is covered, delete this card.</div>",
        middle: "Play the top card of your deck face-down in each line where you have a card.",
        bottom: "",
        keywords: {
            delete: true,
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Life",
        value: 1,
        top: "",
        middle: "Flip 1 card. Flip 1 card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Life",
        value: 2,
        top: "",
        middle: "Draw 1 card. You may flip 1 face-down card.",
        bottom: "",
        keywords: {
            draw: true,
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Life",
        value: 3,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>When this card would be covered:</span> First, play the top card of your deck face-down in another line.</div>",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Life",
        value: 4,
        top: "",
        middle: "If this card is covering a card, draw 1 card.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Life",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Light",
        value: 0,
        top: "",
        middle: "Flip 1 card. Draw cards equal to that card´s value.",
        bottom: "",
        keywords: {
            draw: true,
            flip: true,
        }
    },
    {
        protocol: "Light",
        value: 1,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Draw 1 card.</div>",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Light",
        value: 2,
        top: "",
        middle: "Draw 2 cards. Reveal 1 face-down card. You may shift or flip that card.",
        bottom: "",
        keywords: {
            draw: true,
            flip: true,
            reveal: true,
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Light",
        value: 3,
        top: "",
        middle: "Shift all face-down cards in this line to another line.",
        bottom: "",
        keywords: {
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Light",
        value: 4,
        top: "",
        middle: "Your opponent reveals their hand.",
        bottom: "",
        keywords: {
            reveal: true,
        }
    },
    {
        protocol: "Light",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Love",
        value: 1,
        top: "",
        middle: "Draw the top card of your opponent´s deck.",
        bottom: "<div><span class='emphasis'>End:</span> You may give 1 card from your hand to your opponent. If you do, draw 2 cards.</div>",
        keywords: {
            draw: true,
            give: true,
        }
    },
    {
        protocol: "Love",
        value: 2,
        top: "",
        middle: "Your opponent draws 1 card. Refresh.",
        bottom: "",
        keywords: {
            draw: true,
            refresh: true,
        }
    },
    {
        protocol: "Love",
        value: 3,
        top: "",
        middle: "Take 1 random card from your opponent´s hand. Give 1 card from your hand to your opponent.",
        bottom: "",
        keywords: {
            give: true,
            take: true,
        }
    },
    {
        protocol: "Love",
        value: 4,
        top: "",
        middle: "Reveal 1 card from your hand. Flip 1 card.",
        bottom: "",
        keywords: {
            flip: true,
            reveal: true,
        }
    },
    {
        protocol: "Love",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Love",
        value: 6,
        top: "",
        middle: "Your opponent draws 2 cards.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Luck",
        value: 0,
        top: "",
        middle: "State a number. Draw 3 cards. Reveal 1 card drawn with the face-up value of your stated number. You may play it.",
        bottom: "",
        keywords: {
            draw: true,
            reveal: true,
            play: true,
        }
    },
    {
        protocol: "Luck",
        value: 1,
        top: "",
        middle: "Play the top card of your deck face-down. Flip that card, ignoring its middle commands.",
        bottom: "",
        keywords: {
            play: true,
            flip: true,
        }
    },
    {
        protocol: "Luck",
        value: 2,
        top: "",
        middle: "Discard the top card of your deck. Draw cards equal to the value of the discarded card.",
        bottom: "",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Luck",
        value: 3,
        top: "",
        middle: "State a protocol. Discard the top card of your opponent´s deck. If the discarded card matches the stated protocol, delete 1 card.",
        bottom: "",
        keywords: {
            discard: true,
            delete: true,
        }
    },
    {
        protocol: "Luck",
        value: 4,
        top: "",
        middle: "Discard the top card of your deck. Delete 1 covered or uncovered card that shares a value with the discarded card.",
        bottom: "",
        keywords: {
            discard: true,
            delete: true,
        }
    },
    {
        protocol: "Luck",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Lust",
        value: 0,
        top: "Each player's total value in this line is increased by 10.",
        middle: "Gain control.",
        bottom: "Your opponent can't compile if you have control.",
        keywords: {
            control: true,
            compile: true,
        }
    },
    {
        protocol: "Lust",
        value: 2,
        top: "",
        middle: "You may shift 1 of your opponent´s covered cards to this line.",
        bottom: "Your cards may be played in this stack without matching protocols.",
        keywords: {
            shift: true,
            covered: true,
            play: true,
        }
    },
    {
        protocol: "Lust",
        value: 3,
        top: "",
        middle: "Your opponent reveals 1 random card from their hand. Play that card face-down on their side.",
        bottom: "<div><span class='emphasis'>End:</span> You may discard 1 card. If you did, flip 1 card.</div>",
        keywords: {
            reveal: true,
            play: true,
            facedown: true,
            discard: true,
            flip: true,
        }
    },
    {
        protocol: "Lust",
        value: 4,
        top: "",
        middle: "Reveal your hand. Your opponent loses control.",
        bottom: "<div><span class='emphasis'>After your opponent gains control:</span> Draw 1 card.</div>",
        keywords: {
            reveal: true,
            control: true,
            draw: true,
        }
    },
    {
        protocol: "Lust",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Lust",
        value: 6,
        top: "",
        middle: "Discard 1 card. Your opponent plays 1 card face-down in this line.",
        bottom: "",
        keywords: {
            discard: true,
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Metal",
        value: 0,
        top: "Your opponent´s total value in this line is reduced by 2.",
        middle: "Flip 1 card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Metal",
        value: 1,
        top: "",
        middle: "Draw 2 cards. Your opponent cannot compile on their next turn.",
        bottom: "",
        keywords: {
            draw: true,
            compile: true,
        }
    },
    {
        protocol: "Metal",
        value: 2,
        top: "Your opponent cannot play cards face-down in this line.",
        middle: "",
        bottom: "",
        keywords: {
            facedown: true,
        }
    },
    {
        protocol: "Metal",
        value: 3,
        top: "",
        middle: "Draw 1 card. Delete all cards in 1 other line with 8 or more cards.",
        bottom: "",
        keywords: {
            delete: true,
            draw: true,
        }
    },
    {
        protocol: "Metal",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Metal",
        value: 6,
        top: "<div><span class='emphasis'>When this card would be covered or flipped:</span> First, delete this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            delete: true,
        }
    },
    {
        protocol: "Mirror",
        value: 0,
        top: "Your total value in this line is increased by 1 for each of your opponent´s cards in this line.",
        middle: "",
        bottom: "",
        keywords: {
        }
    },
    {
        protocol: "Mirror",
        value: 1,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> You may resolve the middle command of 1 of your opponent´s cards as if it were on this card.</div>",
        keywords: {
        }
    },
    {
        protocol: "Mirror",
        value: 2,
        top: "",
        middle: "Swap all of your cards in one of your stacks with another one of your stacks.",
        bottom: "",
        keywords: {
            swap: true,
        }
    },
    {
        protocol: "Mirror",
        value: 3,
        top: "",
        middle: "Flip 1 of your cards. Flip 1 of your opponent´s cards in the same line.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Mirror",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After your opponent draws cards:</span> Draw 1 card.</div>",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Mirror",
        value:5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Momentum",
        value: 0,
        top: "",
        middle: "Play the top card of your deck face-down in each line with a compiled protocol.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Momentum",
        value: 1,
        top: "<div><span class='emphasis'>After a player compiles:</span> Play the top card of your deck face-down in this stack.</div>",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Momentum",
        value: 3,
        top: "",
        middle: "Draw 2 cards.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Momentum",
        value: 4,
        top: "",
        middle: "Rearrange your protocols.",
        bottom: "",
        keywords: {
            rearrange: true,
        }
    },
    {
        protocol: "Momentum",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Momentum",
        value: 6,
        top: "<div><span class='emphasis'>After a player compiles:</span> Delete this card.</div>",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            delete: true,
            discard: true,
        }
    },
    {
        protocol: "Nova",
        value: 0,
        top: "<div><span class='emphasis'>Start:</span> Delete all face-up cards in a line where you have exactly 5 cards.</div>",
        middle: "The player with control swaps the positions of 2 of your protocols.",
        bottom: "<div><span class='emphasis'>End:</span> Play the top card of your deck face-down under an uncovered Nova card.</div>",
        keywords: {
            delete: true,
            faceup: true,
            control: true,
            swap: true,
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Nova",
        value: 1,
        top: "",
        middle: "Your opponent discards cards equal to the number of cards in this stack.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Nova",
        value: 2,
        top: "",
        middle: "If this card is covering a Nova card, you may rearrange your protocols. Else, gain control.",
        bottom: "<div><span class='emphasis'>After you rearrange protocols:</span> You may shift 1 face-down card.</div>",
        keywords: {
            rearrange: true,
            control: true,
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Nova",
        value: 3,
        top: "",
        middle: "Shift 1 card with a value less than the number of cards in this stack.",
        bottom: "",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Nova",
        value: 4,
        top: "",
        middle: "Flip 1 card with a value less than the number of cards in this stack.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Nova",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 1,
        top: "",
        middle: "Play the top card of your deck face-down in each line where you have a higher total value than your opponent.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 2,
        top: "<div><span class='emphasis'>End:</span> Play the top card of your deck face-down in each line. Flip this card.</div>",
        middle: "Your opponent plays the top card of their deck face-down in each line.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
            flip: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 3,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> If you have 5 or more cards in your hand, play the top card of your deck face-down in this stack.</div>",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 4,
        top: "",
        middle: "If you have more cards in play than your opponent, delete your opponent´s lowest value covered card.",
        bottom: "",
        keywords: {
            delete: true,
            covered: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Overwhelm",
        value: 6,
        top: "<div><span class='emphasis'>Start:</span> If your opponent has a higher total value in this line than you do, flip this card.</div>",
        middle: "",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Peace",
        value: 1,
        top: "",
        middle: "Both players discard their hand.",
        bottom: "<div><span class='emphasis'>End:</span> If your hand is empty, draw 1 card.</div>",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Peace",
        value: 2,
        top: "",
        middle: "Draw 1 card. Play 1 card face-down.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Peace",
        value: 3,
        top: "",
        middle: "You may discard 1 card. Flip 1 card thas has a value greater than the number of cards in your hand.",
        bottom: "",
        keywords: {
            discard: true,
            flip: true,
        }
    },
    {
        protocol: "Peace",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After you discard cards during your opponent´s turn:</span> Draw 1 card.</div>",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Peace",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Peace",
        value: 6,
        top: "",
        middle: "If you have more then 1 card in your hand, flip this card",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Plague",
        value: 0,
        top: "",
        middle: "Your opponent discards 1 card.",
        bottom: "Your opponent cannot play cards in this line.",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Plague",
        value: 1,
        top: "<div><span class='emphasis'>After your opponent discards cards:</span> Draw 1 card.</div>",
        middle: "Your opponent discards 1 card.",
        bottom: "",
        keywords: {
            discard: true,
            draw: true,
        }
    },
    {
        protocol: "Plague",
        value: 2,
        top: "",
        middle: "Dicard 1 or more cards. Your opponent discards the amount of cards discarded plus 1.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Plague",
        value: 3,
        top: "",
        middle: "Flip each other face-up card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Plague",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> Your opponent deletes 1 of their face-down cards. You may flip this card.</div>",
        keywords: {
            delete: true,
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Plague",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Pride",
        value: 0,
        top: "<div><span class='emphasis'>After you compile:</span> Refresh.</div>",
        middle: "If you have control, shift 1 other card. Else, shift 1 of your cards.",
        bottom: "",
        keywords: {
            compile: true,
            refresh: true,
            control: true,
            shift: true,
        }
    },
    {
        protocol: "Pride",
        value: 2,
        top: "",
        middle: "Draw cards equal to the number of lines where you have a higher total value than your opponent.",
        bottom: "<div><span class='emphasis'>Start:</span> If you have a highter total value than your opponent in this line, draw 1 card.</div>",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Pride",
        value: 3,
        top: "",
        middle: "Flip 1 of your face-down cards.",
        bottom: "",
        keywords: {
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Pride",
        value: 4,
        top: "",
        middle: "If you have control, you may shift 1 of your opponent´s cards to this line.",
        bottom: "",
        keywords: {
            control: true,
            shift: true,
        }
    },
    {
        protocol: "Pride",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Pride",
        value: 6,
        top: "<div><span class='emphasis'>After your opponent gains control:</span> Flip this card.</div>",
        middle: "If your opponent has control, flip this card.",
        bottom: "",
        keywords: {
            control: true,
            flip: true,
        }
    },

    {
        protocol: "Psychic",
        value: 0,
        top: "",
        middle: "Draw 2 cards. Your opponent discards 2 cards, then reveals their hand.",
        bottom: "",
        keywords: {
            discard: true,
            draw: true,
            reveal: true,
        }
    },
    {
        protocol: "Psychic",
        value: 1,
        top: "Your opponent can only play cards face-down.",
        middle: "",
        bottom: "<div><span class='emphasis'>Start:</span> Flip this card.</div>",
        keywords: {
            flip: true,
            facedown: true,
        }
    },
    {
        protocol: "Psychic",
        value: 2,
        top: "",
        middle: "Your opponent discards 2 cards. Rearrange their protocols.",
        bottom: "",
        keywords: {
            discard: true,
            rearrange: true,
        }
    },
    {
        protocol: "Psychic",
        value: 3,
        top: "",
        middle: "Your opponent discards 1 card. Shift 1 of their cards.",
        bottom: "",
        keywords: {
            discard: true,
            shift: true,
        }
    },
    {
        protocol: "Psychic",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>End:</span> You may return 1 of your opponent´s cards. If you do, flip this card.</div>",
        keywords: {
            flip: true,
            return: true,
        }
    },
    {
        protocol: "Psychic",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Rigid",
        value: 1,
        top: "",
        middle: "Flip 1 of your opponent´s face-up cards.",
        bottom: "<div><span class='emphasis'>End:</span> Play 1 card face-down in each other line where your opponent´s uncovered card is face-up.</div>",
        keywords: {
            flip: true,
            faceup: true,
            play: true,
            facedown: true,
            uncovered: true,
        }
    },
    {
        protocol: "Rigid",
        value: 2,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After you use your action to play a card face-down:</span> Play the top card of your deck face-down in the same stack.</div>",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Rigid",
        value: 3,
        top: "",
        middle: "Play 1 card face-down directly under this card.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Rigid",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>When this card would be covered by a face-down card:</span> First, draw 1 card.</div>",
        keywords: {
            covered: true,
            facedown: true,
            draw: true,
        }
    },
    {
        protocol: "Rigid",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Rigid",
        value: 7,
        top: "<div><span class='emphasis'>End:</span> Your opponent chooses to draw 1 card of play 1 card.</div>",
        middle: "Discard 1 card.",
        bottom: "This card cannot be flipped of shifted.",
        keywords: {
            draw: true,
            play: true,
            discard: true,
        }
    },
    {
        protocol: "Sloth",
        value: 0,
        top: "Your total value in this line is increased by 5 if this card is covered by a Sloth card.",
        middle: "Draw cards equal to the number of lines where you have a lower total value than your opponent.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Sloth",
        value: 1,
        top: "",
        middle: "Return 1 other card. If the returned cards is one of your cards, refresh.",
        bottom: "<div><span class='emphasis'>After you refresh:</span> Play the top card of your deck face-down in this stack.</div> ",
        keywords: {
            return: true,
            refresh: true,
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Sloth",
        value: 2,
        top: "",
        middle: "Flip 1 of your covered cards.",
        bottom: "<div><span class='emphasis'>Start:</span> You may put 1 card from your hand on the bottom of your deck.</div>",
        keywords: {
            flip: true,
            covered: true,
        }
    },
    {
        protocol: "Sloth",
        value: 3,
        top: "",
        middle: "Your opponent discards 2 cards.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Sloth",
        value: 4,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>When this card would be covered: </span>First, flip 1 face-up card.</div>",
        keywords: {
            covered: true,
            flip: true,
            faceup: true,
        }
    },
    {
        protocol: "Sloth",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Smoke",
        value: 0,
        top: "",
        middle: "Play the top card of your deck face-down in each line with a face-down card.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Smoke",
        value: 1,
        top: "",
        middle: "Flip 1 of your cards. You may shift that card.",
        bottom: "",
        keywords: {
            flip: true,
            shift: true,
        }
    },
    {
        protocol: "Smoke",
        value: 2,
        top: "Your total value in this line is increased by 1 for each face-down card in this line.",
        middle: "",
        bottom: "",
        keywords: {
            facedown: true,
        }
    },
    {
        protocol: "Smoke",
        value: 3,
        top: "",
        middle: "Play 1 card face-down in a line with a face-down card.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Smoke",
        value: 4,
        top: "",
        middle: "Shift 1 covered face-down card.",
        bottom: "",
        keywords: {
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Smoke",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Speed",
        value: 0,
        top: "",
        middle: "Play 1 card.",
        bottom: "",
        keywords: {
            play: true,
        }
    },
    {
        protocol: "Speed",
        value: 1,
        top: "<div><span class='emphasis'>After you clear cache:</span> Draw 1 card.</div>",
        middle: "Draw 2 cards.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Speed",
        value: 2,
        top: "<div><span class='emphasis'>When this card would be deleted by compiling:</span> Shift this card, even if this card is covered.</div>",
        middle: "",
        bottom: "",
        keywords: {
            shift: true,
        }
    },
    {
        protocol: "Speed",
        value: 3,
        top: "",
        middle: "Shift 1 of your other cards.",
        bottom: "<div><span class='emphasis'>End:</span> You may shift 1 of your cards. If you do, flip this card.</div>",
        keywords: {
            flip: true,
            shift: true,
        }
    },
    {
        protocol: "Speed",
        value: 4,
        top: "",
        middle: "Shift 1 of your opponent´s face-down cards.",
        bottom: "",
        keywords: {
            shift: true,
            facedown: true,
        }
    },
    {
        protocol: "Speed",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Spirit",
        value: 0,
        top: "",
        middle: "Refresh. Draw 1 card.",
        bottom: "Skip your check cache phase.",
        keywords: {
            draw: true,
            refresh: true,
        }
    },
    {
        protocol: "Spirit",
        value: 1,
        top: "When you play cards face-up, they may be played without matching protocols.",
        middle: "Draw 2 cards.",
        bottom: "<div><span class='emphasis'>Start:</span> Either discard 1 card or flip this card.</div>",
        keywords: {
            discard: true,
            draw: true,
            flip: true,
        }
    },
    {
        protocol: "Spirit",
        value: 2,
        top: "",
        middle: "You may flip 1 card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Spirit",
        value: 3,
        top: "<div><span class='emphasis'>After you draw cards:</span> You may shift this card, even if this card is covered.</div>",
        middle: "",
        bottom: "",
        keywords: {
            shift: true,
            draw: true,
        }
    },
    {
        protocol: "Spirit",
        value: 4,
        top: "",
        middle: "Swap the positions of 2 of your protocols",
        bottom: "",
        keywords: {
            swap: true,
        }
    },
    {
        protocol: "Spirit",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Time",
        value: 0,
        top: "",
        middle: "Play 1 card from your trash. Shuffle your trash into your deck.",
        bottom: "",
        keywords: {
            play: true,
        }
    },
    {
        protocol: "Time",
        value: 1,
        top: "",
        middle: "Flip 1 covered card. Discard your entire deck.",
        bottom: "",
        keywords: {
            flip: true,
            discard: true,
        }
    },
    {
        protocol: "Time",
        value: 2,
        top: "<div><span class='emphasis'>After you shuffle your deck:</span> Draw 1 card and you may shift this card.</div>",
        middle: "If there are any cards in your trash, you may shuffle your trash into your deck.",
        bottom: "",
        keywords: {
            draw: true,
            shift: true,
        }
    },
    {
        protocol: "Time",
        value: 3,
        top: "",
        middle: "Reveal 1 card from your trash. Play it face-down in another line.",
        bottom: "",
        keywords: {
            reveal: true,
            facedown: true,
        }
    },
    {
        protocol: "Time",
        value: 4,
        top: "",
        middle: "Draw 2 cards. Discard 2 cards.",
        bottom: "",
        keywords: {
            draw: true,
            discard: true,
        }
    },
    {
        protocol: "Time",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Unity",
        value: 0,
        top: "",
        middle: "If there is another Unity card in the field, either flip 1 card or draw 1 card.",
        bottom: "<div><span class='emphasis'>When this card would be covered by a Unity card:</span> First, either flip 1 card or draw 1 card.</div>",
        keywords: {
            discard: true,
            flip: true,
        }
    },
    {
        protocol: "Unity",
        value: 1,
        top: "<div><span class='emphasis'>Start:</span> If this card is covered, you may shift this card.</div>",
        middle: "If there are 5 or more Unity cards in the field, flip the Unity protocol to the compiled side and delete all cards in that line.",
        bottom: "Unity cards may be played face-up in this line.",
        keywords: {
            shift: true,
            compile: true,
            faceup: true,
        }
    },
    {
        protocol: "Unity",
        value: 2,
        top: "",
        middle: "Draw cards equal to the number of Unity cards in the field.",
        bottom: "",
        keywords: {
            draw: true,
        }
    },
    {
        protocol: "Unity",
        value: 3,
        top: "",
        middle: "If there is another Unity card in the field, you may flip 1 face-up card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Unity",
        value: 4,
        top: "<div><span class='emphasis'>Start:</span> If you hand is empty, reveal your deck, draw all Unity cards from it, and shuffle your deck.</div>",
        middle: "",
        bottom: "",
        keywords: {
            reveal: true,
            draw: true,
        }
    },
    {
        protocol: "Unity",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "War",
        value: 0,
        top: "<div><span class='emphasis'>After you refresh:</span> You may flip this card.</div>",
        middle: "",
        bottom: "<div><span class='emphasis'>After your opponent draws cards:</span> You may delete 1 card.</div>",
        keywords: {
            refresh: true,
            flip: true,
            draw: true,
            delete: true,
        }
    },
    {
        protocol: "War",
        value: 1,
        top: "",
        middle: "",
        bottom: "<div><span class='emphasis'>After your opponent refreshes:</span> Discard any number of cards. Refresh.</div>",
        keywords: {
            discard: true,
            refresh: true,
        }
    },
    {
        protocol: "War",
        value: 2,
        top: "",
        middle: "Flip 1 card.",
        bottom: "<div><span class='emphasis'>After your opponent compiles:</span> Your opponent discards their hand.</div>",
        keywords: {
            flip: true,
            discard: true,
            compile: true,
        }
    },
    {
        protocol: "War",
        value: 3,
        top: "",
        middle: "Draw 1 card.",
        bottom: "<div><span class='emphasis'>After your opponent discards cards:</span> You may play 1 card face-down.</div>",
        keywords: {
            discard: true,
            draw: true,
            facedown: true,
        }
    },
    {
        protocol: "War",
        value: 4,
        top: "",
        middle: "Your opponent discards 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "War",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Water",
        value: 0,
        top: "",
        middle: "Flip 1 other card. Flip this card.",
        bottom: "",
        keywords: {
            flip: true,
        }
    },
    {
        protocol: "Water",
        value: 1,
        top: "",
        middle: "Play the top card of your deck face-down in each other line.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Water",
        value: 2,
        top: "",
        middle: "Draw 2 cards. Rearrange your protocols.",
        bottom: "",
        keywords: {
            draw: true,
            rearrange: true,
        }
    },
    {
        protocol: "Water",
        value: 3,
        top: "",
        middle: "Return all cards with a value of 2 in 1 line.",
        bottom: "",
        keywords: {
            return: true,
        }
    },
    {
        protocol: "Water",
        value: 4,
        top: "",
        middle: "Return 1 of your cards.",
        bottom: "",
        keywords: {
            return: true,
        }
    },
    {
        protocol: "Water",
        value: 5,
        top: "",
        middle: "You discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
    {
        protocol: "Wrath",
        value: 0,
        top: "All cards with the highest value in this line do not add to a player's total value in this line.",
        middle: "Play the top card of your deck face-down in this stack.",
        bottom: "",
        keywords: {
            play: true,
            facedown: true,
        }
    },
    {
        protocol: "Wrath",
        value: 1,
        top: "",
        middle: "Draw 1 card",
        bottom: "<div><span class='emphasis'>End:</span> Lose Control. If you did, delete 1 face-up card.</div>",
        keywords: {
            draw: true,
            delete: true,
            faceup: true,
        }
    },
    {
        protocol: "Wrath",
        value: 2,
        top: "",
        middle: "Flip all face-up cards in a line with the most cards.",
        bottom: "",
        keywords: {
            flip: true,
            faceup: true,
        }
    },
    {
        protocol: "Wrath",
        value: 3,
        top: "",
        middle: "Flip 1 face-up card.",
        bottom: "",
        keywords: {
            flip: true,
            faceup: true,
        }
    },
    {
        protocol: "Wrath",
        value: 4,
        top: "",
        middle: "Lose control. If you did, your opponent discards 2 cards.",
        bottom: "",
        keywords: {
            control: true,
            discard: true,
        }
    },
    {
        protocol: "Wrath",
        value: 5,
        top: "",
        middle: "Discard 1 card.",
        bottom: "",
        keywords: {
            discard: true,
        }
    },
]

initialize();

function initialize() {
    let array = cards;
    displayCards(array);
}

$(".js_protocol").click(function() {
    checkFilters();
})
$(".js_value").click(function() {
    checkFilters();
})
$(".js_keyword").click(function() {
    checkFilters();
})
$(".js_select-all-protocol").click(function() {
    $(".js_protocol").prop("checked", true);
    checkFilters();
})
$(".js_remove-all-protocol").click(function() {
    $(".js_protocol").prop("checked", false);
    checkFilters();
})
$(".js_select-main1-protocol").click(function() {
    $(".js_darkness, .js_death, .js_fire, .js_gravity, .js_life, .js_light, .js_metal, .js_plague, .js_psychic, .js_speed, .js_spirit, .js_water").prop("checked", true);
    checkFilters();
})
$(".js_select-aux1-protocol").click(function() {
    $(".js_apathy, .js_hate, .js_love").prop("checked", true);
    checkFilters();
})
$(".js_select-main2-protocol").click(function() {
    $(".js_chaos, .js_clarity, .js_corruption, .js_courage, .js_fear, .js_ice, .js_luck, .js_mirror, .js_peace, .js_smoke, .js_time, .js_war").prop("checked", true);
    checkFilters();
})
$(".js_select-aux2-protocol").click(function() {
    $(".js_assimilation, .js_diversity, .js_unity").prop("checked", true);
    checkFilters();
})
$(".js_select-main3-protocol").click(function() {
    $(".js_ambush, .js_envy, .js_gluttony, .js_greed, .js_fulcrum, .js_lust, .js_nova, .js_momentum, .js_overwhelm, .js_pride, .js_sloth, .js_wrath").prop("checked", true);
    checkFilters();
})
$(".js_select-aux3-protocol").click(function() {
    $(".js_inert, .js_flexible, .js_rigid").prop("checked", true);
    checkFilters();
})
$(".js_select-all-value").click(function() {
    $(".js_value").prop("checked", true);
    checkFilters();
})
$(".js_remove-all-value").click(function() {
    $(".js_value").prop("checked", false);
    checkFilters();
})
$(".js_select-all-keywords").click(function() {
    $(".js_keyword").prop("checked", true);
    checkFilters();
})
$(".js_remove-all-keywords").click(function() {
    $(".js_keyword").prop("checked", false);
    checkFilters();
})

function checkFilters() {
    let array = cards;

    let [ambush, apathy, assimilation, chaos, clarity, corruption, courage, darkness, death, diversity, envy, fear, fire, flexible, fulcrum, gluttony, gravity, greed, hate, ice, inert, life, light, love, luck, lust, metal, mirror, momentum, nova, overwhelm, peace, plague, pride, psychic, rigid, sloth, smoke, speed, spirit, time, unity, war, water, wrath] = checkProtocols();

    let [zero, one, two, three, four, five, six, seven] = checkValue();

    let [clearcache, deleteVar, discard, draw, facedown, flip, give, play, rearrange, returnVar, reveal, refresh, shift, swap, take, compile] = checkKeywords();

    array = getProtocols(array, ambush, apathy, assimilation, chaos, clarity, corruption, courage, darkness, death, diversity, envy, fear, fire, flexible, fulcrum, gluttony, gravity, greed, hate, ice, inert, life, light, love, luck, lust, metal, mirror, momentum, nova, overwhelm, peace, plague, pride, psychic, rigid, sloth, smoke, speed, spirit, time, unity, war, water, wrath);

    array = getValue(array, zero, one, two, three, four, five, six, seven);

    array = getKeywords(array, clearcache, deleteVar, discard, draw, facedown, flip, give, play, rearrange, returnVar, reveal, refresh, shift, swap, take, compile);

    displayCards(array);
}

function checkProtocols() {
    let ambush = $('.js_ambush').is(':checked');
    let apathy = $('.js_apathy').is(':checked');
    let assimilation = $('.js_assimilation').is(':checked');
    let chaos = $('.js_chaos').is(':checked');
    let clarity = $('.js_clarity').is(':checked');
    let corruption = $('.js_corruption').is(':checked');
    let courage = $('.js_courage').is(':checked');
    let darkness = $('.js_darkness').is(':checked');
    let death = $('.js_death').is(':checked');
    let diversity = $('.js_diversity').is(':checked');
    let envy = $('.js_envy').is(':checked');
    let fear = $('.js_fear').is(':checked');
    let fire = $('.js_fire').is(':checked');
    let flexible = $('.js_flexible').is(':checked');
    let fulcrum = $('.js_fulcrum').is(':checked');
    let gluttony = $('.js_gluttony').is(':checked');
    let gravity = $('.js_gravity').is(':checked');
    let greed = $('.js_greed').is(':checked');
    let hate = $('.js_hate').is(':checked');
    let ice = $('.js_ice').is(':checked');
    let inert = $('.js_inert').is(':checked');
    let life = $('.js_life').is(':checked');
    let light = $('.js_light').is(':checked');
    let love = $('.js_love').is(':checked');
    let luck = $('.js_luck').is(':checked');
    let lust = $('.js_lust').is(':checked');
    let metal = $('.js_metal').is(':checked');
    let mirror = $('.js_mirror').is(':checked');
    let momentum = $('.js_momentum').is(':checked');
    let nova = $('.js_nova').is(':checked');
    let overwhelm = $('.js_overwhelm').is(':checked');
    let peace = $('.js_peace').is(':checked');
    let plague = $('.js_plague').is(':checked');
    let pride = $('.js_pride').is(':checked');
    let psychic = $('.js_psychic').is(':checked');
    let rigid = $('.js_rigid').is(':checked');
    let sloth = $('.js_sloth').is(':checked');
    let smoke = $('.js_smoke').is(':checked');
    let speed = $('.js_speed').is(':checked');
    let spirit = $('.js_spirit').is(':checked');
    let time = $('.js_time').is(':checked');
    let unity = $('.js_unity').is(':checked');
    let war = $('.js_war').is(':checked');
    let water = $('.js_water').is(':checked');
    let wrath = $('.js_wrath').is(':checked');

    return [ambush, apathy, assimilation, chaos, clarity, corruption, courage, darkness, death, diversity, envy, fear, fire, flexible, fulcrum, gluttony, gravity, greed, hate, ice, inert, life, light, love, luck, lust, metal, mirror, momentum, nova, overwhelm, peace, plague, pride, psychic, rigid, sloth, smoke, speed, spirit, time, unity, war, water, wrath];
};

function checkValue() {
    let zero = $('.js_zero').is(':checked');
    let one = $('.js_one').is(':checked');
    let two = $('.js_two').is(':checked');
    let three = $('.js_three').is(':checked');
    let four = $('.js_four').is(':checked');
    let five = $('.js_five').is(':checked');
    let six = $('.js_six').is(':checked');
    let seven = $('.js_seven').is(':checked');

    return [zero, one, two, three, four, five, six, seven];
};

function checkKeywords() {
    let clearcache = $('.js_clearcache').is(':checked');
    let deleteVar = $('.js_delete').is(':checked');
    let discard = $('.js_discard').is(':checked');
    let draw = $('.js_draw').is(':checked');
    let facedown = $('.js_facedown').is(':checked');
    let flip = $('.js_flip').is(':checked');
    let give = $('.js_give').is(':checked');
    let play = $('.js_play').is(':checked');
    let rearrange = $('.js_rearrange').is(':checked');
    let returnVar = $('.js_return').is(':checked');
    let reveal = $('.js_reveal').is(':checked');
    let refresh = $('.js_refresh').is(':checked');
    let shift = $('.js_shift').is(':checked');
    let swap = $('.js_swap').is(':checked');
    let take = $('.js_take').is(':checked');
    let compile = $('.js_compile').is(':checked');

    return [clearcache, deleteVar, discard, draw, facedown,flip, give, play, rearrange, returnVar, reveal, refresh, shift, swap, take, compile];
}

function getProtocols(array, ambush, apathy, assimilation, chaos, clarity, corruption, courage, darkness, death, diversity, envy, fear, fire, flexible, fulcrum, gluttony, gravity, greed, hate, ice, inert, life, light, love, luck, lust, metal, mirror, momentum, nova, overwhelm, peace, plague, pride, psychic, rigid, sloth, smoke, speed, spirit, time, unity, war, water, wrath) {
    if (!ambush) {
        array = array.filter(cards => cards.protocol != "Ambush");
    }
    if (!apathy) {
        array = array.filter(cards => cards.protocol != "Apathy");
    }
    if (!assimilation) {
        array = array.filter(cards => cards.protocol != "Assimilation");
    }
    if (!chaos) {
        array = array.filter(cards => cards.protocol != "Chaos");
    }
    if (!clarity) {
        array = array.filter(cards => cards.protocol != "Clarity");
    }
    if (!corruption) {
        array = array.filter(cards => cards.protocol != "Corruption");
    }
    if (!courage) {
        array = array.filter(cards => cards.protocol != "Courage");
    }
    if (!darkness) {
        array = array.filter(cards => cards.protocol != "Darkness");
    }
    if (!death) {
        array = array.filter(cards => cards.protocol != "Death");
    }
    if (!diversity) {
        array = array.filter(cards => cards.protocol != "Diversity");
    }
    if (!envy) {
        array = array.filter(cards => cards.protocol != "Envy");
    }
    if (!fear) {
        array = array.filter(cards => cards.protocol != "Fear");
    }
    if (!fire) {
        array = array.filter(cards => cards.protocol != "Fire");
    }
    if (!flexible) {
        array = array.filter(cards => cards.protocol != "Flexible");
    }
    if (!fulcrum) {
        array = array.filter(cards => cards.protocol != "Fulcrum");
    }
    if (!gluttony) {
        array = array.filter(cards => cards.protocol != "Gluttony");
    }
    if (!gravity) {
        array = array.filter(cards => cards.protocol != "Gravity");
    }
    if (!greed) {
        array = array.filter(cards => cards.protocol != "Greed");
    }
    if (!hate) {
        array = array.filter(cards => cards.protocol != "Hate");
    }
    if (!ice) {
        array = array.filter(cards => cards.protocol != "Ice");
    }
    if (!inert) {
        array = array.filter(cards => cards.protocol != "Inert");
    }
    if (!life) {
        array = array.filter(cards => cards.protocol != "Life");
    }
    if (!light) {
        array = array.filter(cards => cards.protocol != "Light");
    }
    if (!love) {
        array = array.filter(cards => cards.protocol != "Love");
    }
    if (!lust) {
        array = array.filter(cards => cards.protocol != "Lust");
    }
    if (!luck) {
        array = array.filter(cards => cards.protocol != "Luck");
    }
    if (!metal) {
        array = array.filter(cards => cards.protocol != "Metal");
    }
    if (!mirror) {
        array = array.filter(cards => cards.protocol != "Mirror");
    }
    if (!momentum) {
        array = array.filter(cards => cards.protocol != "Momentum");
    }
    if (!nova) {
        array = array.filter(cards => cards.protocol != "Nova");
    }
    if (!overwhelm) {
        array = array.filter(cards => cards.protocol != "Overwhelm");
    }
    if (!peace) {
        array = array.filter(cards => cards.protocol != "Peace");
    }
    if (!plague) {
        array = array.filter(cards => cards.protocol != "Plague");
    }
    if (!pride) {
        array = array.filter(cards => cards.protocol != "Pride");
    }
    if (!psychic) {
        array = array.filter(cards => cards.protocol != "Psychic");
    }
    if (!rigid) {
        array = array.filter(cards => cards.protocol != "Rigid");
    }
    if (!sloth) {
        array = array.filter(cards => cards.protocol != "Sloth");
    }
    if (!smoke) {
        array = array.filter(cards => cards.protocol != "Smoke");
    }
    if (!speed) {
        array = array.filter(cards => cards.protocol != "Speed");
    }
    if (!spirit) {
        array = array.filter(cards => cards.protocol != "Spirit");
    }
    if (!time) {
        array = array.filter(cards => cards.protocol != "Time");
    }
    if (!unity) {
        array = array.filter(cards => cards.protocol != "Unity");
    }
    if (!war) {
        array = array.filter(cards => cards.protocol != "War");
    }
    if (!water) {
        array = array.filter(cards => cards.protocol != "Water");
    }
   if (!wrath) {
        array = array.filter(cards => cards.protocol != "Wrath");
    }

    return array;
}

function getValue(array, zero, one, two, three, four, five, six, seven) {
    if (!zero) {
        array = array.filter(cards => cards.value != 0);
    }
    if (!one) {
        array = array.filter(cards => cards.value != 1);
    }
    if (!two) {
        array = array.filter(cards => cards.value != 2);
    }
    if (!three) {
        array = array.filter(cards => cards.value != 3);
    }
    if (!four) {
        array = array.filter(cards => cards.value != 4);
    }
    if (!five) {
        array = array.filter(cards => cards.value != 5);
    }
    if (!six) {
        array = array.filter(cards => cards.value != 6);
    }
    if (!seven) {
        array = array.filter(cards => cards.value != 7);
    }

    return array;
}

function getKeywords(array, clearcache, deleteVar, discard, draw, facedown, flip, give, play, rearrange, returnVar, reveal, refresh, shift, swap, take, compile) {
    if (clearcache) {
        array = array.filter(cards => cards.keywords.clearcache ==true);
    }
    if (deleteVar) {
        array = array.filter(cards => cards.keywords.delete == true);
    }
    if (discard) {
        array = array.filter(cards => cards.keywords.discard == true);
    }
    if (draw) {
        array = array.filter(cards => cards.keywords.draw == true);
    }
    if (facedown) {
        array = array.filter(cards => cards.keywords.facedown == true);
    }
    if (flip) {
        array = array.filter(cards => cards.keywords.flip == true);
    }
    if (give) {
        array = array.filter(cards => cards.keywords.give == true);
    }
    if (play) {
        array = array.filter(cards => cards.keywords.play == true);
    }
    if (rearrange) {
        array = array.filter(cards => cards.keywords.rearrange == true);
    }
    if (returnVar) {
        array = array.filter(cards => cards.keywords.return == true);
    }
    if (reveal) {
        array = array.filter(cards => cards.keywords.reveal == true);
    }
    if (refresh) {
        array = array.filter(cards => cards.keywords.refresh == true);
    }
    if (shift) {
        array = array.filter(cards => cards.keywords.shift == true);
    }
    if (swap) {
        array = array.filter(cards => cards.keywords.swap == true);
    }
    if (take) {
        array = array.filter(cards => cards.keywords.take == true);
    }
    if (compile) {
        array = array.filter(cards => cards.keywords.compile == true);
    }
    return array;
}

function displayCards(array) {
    $(".card-container").empty();

    $(array).each(function( index ) {
        let topBackground = this.top != "" ? "card-box--opaque" : "";
        let middleBackground = this.middle != "" ? "card-box--opaque" : "";
        let bottomBackground = this.bottom != "" ? "card-box--opaque" : "";

        $(".card-container").append(`
            <div class="card card--${this.protocol.toLowerCase()}">
                <div class="card__top">
                    <h2 class="card__protocol">${this.protocol}</h2>
                    <h2 class="card__value">${this.value}</h2>
                </div>
                <div class="card__body">
                    <div class="card__box ${topBackground}"><div>${this.top}</div></div>
                    <div class="card__box ${middleBackground}">${this.middle}</div>
                    <div class="card__box ${bottomBackground}">${this.bottom}</div>
                </div>
            </div>
        `)
      });
}
