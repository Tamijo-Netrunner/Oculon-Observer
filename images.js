import {out} from "./out.js"

export function cardsearch(card) {
  return out.printings.find(record => record["Name"].toLowerCase().includes(card.toLowerCase()));
}