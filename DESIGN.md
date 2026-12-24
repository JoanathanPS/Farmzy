# Farmzy design guide

**The idea:** a flat, sunny farm where the buyers arrive. Everything else stays plain, so the farm and the numbers stand out.

## Colours

All of them come from the farm scene. They're set in `frontend/src/app/globals.css`.

| Name | Value | Use |
|---|---|---|
| `ink` | `#17246B` | Text, main buttons, dark sections |
| `sky` | `#CFE9F5` | Headers, the hero, cards |
| white | `#FFFFFF` | Pages and forms |
| `leaf` | `#0F5A30` | Only for yes: agreeing, and what farms supply |
| `tomato` | `#CF2E13` | What buyers need, sliders and errors |
| `crate` | `#FFC61A` | The scene, and links you point at |
| `bill` | `#F9C3CE` | Only for bills, like the pink copy in a market bill book |

Text needs a contrast of at least 4.5 to 1 with its background.

## Type

**Anek Tamil** draws both English and Tamil, so neither looks like an afterthought. Headlines are wide and extra bold. Weights in kg are the biggest thing on any order.

## The hero

- **The words and the scene are two boxes that never overlap.** The scene's sky continues behind the words, so they still look like one picture.
- The important part of the scene always fits. Extra space shows more field and sky.
- Phones held sideways put the words on the left and the scene on the right.
- The scroll story is the only big animation on the site.
- If someone's device asks for less motion, they get the finished scene and the story as a list.

## App pages

- One main action for each card, with buttons at least 44 px tall.
- The farmer's screen uses few words, big numbers and plain yes or no answers.
- Errors say what's wrong and how to fix it, next to the button.
- A selected tab or a yes is never shown by colour alone.

## Words

Short, plain sentences. Say *helper* or *middleman*, not *intermediary*. Always say when something is an example.
