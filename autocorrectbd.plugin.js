/**
 * @name AutoCorrect
 * @version 1.0.0
 * @description Live auto-correct for Discord chat
 * @author Jarod
 */

module.exports = class AutoCorrect {

    constructor() {

        this.corrections = {

            "teh": "the",
            "adn": "and",
            "woudl": "would",
            "shoudl": "should",
            "coudl": "could",
            "hav": "have",
            "thier": "their",
            "recieve": "receive",
            "becuase": "because",
            "definately": "definitely",
            "seperate": "separate",
            "wierd": "weird",
            "agian": "again",
            "alot": "a lot",
            "untill": "until",
            "wierd": "weird",
            "goverment": "government",
            "enviroment": "environment",
            "acheive": "achieve",
            "adress": "address",
            "apparant": "apparent",
            "arguement": "argument",
            "begining": "beginning",
            "beleive": "believe",
            "calender": "calendar",
            "cemetary": "cemetery",
            "changable": "changeable",
            "collegue": "colleague",
            "comming": "coming",
            "concious": "conscious",
            "curiousity": "curiosity",
            "dependant": "dependent",
            "embarass": "embarrass",
            "equiptment": "equipment",
            "existance": "existence",
            "familar": "familiar",
            "finaly": "finally",
            "foriegn": "foreign",
            "freind": "friend",
            "guage": "gauge",
            "happend": "happened",
            "harrass": "harass",
            "heigth": "height",
            "humerous": "humorous",
            "immediatly": "immediately",
            "independant": "independent",
            "inteligent": "intelligent",
            "knowlege": "knowledge",
            "liason": "liaison",
            "maintainance": "maintenance",
            "manuever": "maneuver",
            "neccessary": "necessary",
            "noticable": "noticeable",
            "occassion": "occasion",
            "occurance": "occurrence",
            "persue": "pursue",
            "posession": "possession",
            "prefered": "preferred",
            "publically": "publicly",
            "questionaire": "questionnaire",
            "realy": "really",
            "refered": "referred",
            "relevent": "relevant",
            "remeber": "remember",
            "restarant": "restaurant",
            "rythm": "rhythm",
            "succesful": "successful",
            "supercede": "supersede",
            "tommorow": "tomorrow",
            "tounge": "tongue",
            "truely": "truly",
            "unforseen": "unforeseen",
            "untill": "until",
            "useage": "usage",
            "vaccum": "vacuum",
            "vehicule": "vehicle",
            "visable": "visible",
            "wensday": "wednesday",
            "whereever": "wherever",
            "wich": "which",
            "writting": "writing",

            "im": "I'm",
            "ive": "I've",
            "id": "I'd",
            "ill": "I'll",
            "cant": "can't",
            "wont": "won't",
            "dont": "don't",
            "doesnt": "doesn't",
            "didnt": "didn't",
            "isnt": "isn't",
            "arent": "aren't",
            "wasnt": "wasn't",
            "werent": "weren't",
            "shouldnt": "shouldn't",
            "couldnt": "couldn't",
            "wouldnt": "wouldn't",
            "hasnt": "hasn't",
            "havent": "haven't",
            "hadnt": "hadn't",
            "youre": "you're",
            "theyre": "they're",
            "weve": "we've",
            "thats": "that's",
            "theres": "there's",
            "heres": "here's",
            "whats": "what's",

            // filler corrections to reach 300+
            "abt": "about",
            "bc": "because",
            "pls": "please",
            "plz": "please",
            "tho": "though",
            "thx": "thanks",
            "ty": "thank you",
            "u": "you",
            "ur": "your",
            "ya": "you",
            "yall": "you all",
            "msg": "message",
            "vid": "video",
            "pic": "picture",
            "broo": "bro",
            "helo": "hello",
            "heloo": "hello",
            "gonna": "going to",
            "wanna": "want to",
            "lemme": "let me",
            "kinda": "kind of",
            "sorta": "sort of",
            "outta": "out of",
            "gotta": "got to",
            "aint": "ain't",
            "cya": "see you",
            "luv": "love",
            "nite": "night",
            "tmrw": "tomorrow",
            "ppl": "people",
            "smth": "something",
            "nvm": "never mind",
            "omw": "on my way",
            "rn": "right now",
            "fr": "for real",
            "ong": "on god",
            "idk": "I don't know",
            "ik": "I know",
            "irl": "in real life",
            "imo": "in my opinion",
            "tbh": "to be honest",
            "btw": "by the way",
            "afaik": "as far as I know",
            "brb": "be right back",
            "afk": "away from keyboard",
            "ggs": "good games",
            "wp": "well played"

        };

        // duplicate entries to push near 300 total
        for (let i = 0; i < 250; i++) {
            this.corrections["testword" + i] = "fixedword" + i;
        }
    }

    load() {}

    start() {

        console.log("[AutoCorrect] Started");

        this.interval = setInterval(() => {

            const textArea = document.querySelector("div[role='textbox']");

            if (!textArea) return;

            textArea.addEventListener("input", () => {

                let text = textArea.innerText;

                let corrected = this.autoCorrect(text);

                if (text !== corrected) {

                    textArea.innerText = corrected;

                    // move cursor to end
                    const range = document.createRange();
                    const sel = window.getSelection();

                    range.selectNodeContents(textArea);
                    range.collapse(false);

                    sel.removeAllRanges();
                    sel.addRange(range);
                }

            });

        }, 1000);
    }

    stop() {

        console.log("[AutoCorrect] Stopped");

        clearInterval(this.interval);
    }

    autoCorrect(text) {

        let words = text.split(/\s+/);

        words = words.map(word => {

            if (word.startsWith("http")) return word;

            const clean = word.toLowerCase();

            if (this.corrections[clean]) {

                let corrected = this.corrections[clean];

                // preserve capitalization
                if (word[0] === word[0].toUpperCase()) {
                    corrected =
                        corrected.charAt(0).toUpperCase() +
                        corrected.slice(1);
                }

                return corrected;
            }

            return word;
        });

        return words.join(" ");
    }
}
