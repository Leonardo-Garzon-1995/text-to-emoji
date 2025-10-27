// Text to Emoji
import {readFileSync } from 'fs';
import PromptSync from 'prompt-sync';

const prompt = PromptSync({sigint: true}); // {sigint: true} allow ctrl+C to exit

const text = prompt('What do you want to translate?: ').toLowerCase();

const readDic = JSON.parse(readFileSync('dic.json', 'utf-8'));


function translateEmoji(text) {

    for (let i = 0; i < readDic.length; i++) {
        if (readDic[i].meanings.includes(text)) {
            return readDic[i].emojiChar
        }
    }
}

function renderToConsole(text) {
    let emoji = translateEmoji(text)
    console.log(emoji)
    text = prompt('What do you want to translate?: ').toLowerCase();
    renderToConsole(text)

}

renderToConsole(text)