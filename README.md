# Green Steel Respawn Anchor Add-on

A Minecraft Bedrock Edition add-on that adds a Green Steel Respawn Anchor with glowing golden details: a durable anchor entity for your world and a throwable anchor item that acts as a weapon, dealing 1.5 hearts (3 damage points) of impact damage to the player or mob it hits, with lava-based bonus damage, particle effects, and script-powered behavior. The add-on ships as a behavior pack and a resource pack, compatible with modern Bedrock versions on mobile and other Bedrock platforms.

## Features

- Anchor entity `endersteel:green_steel_respawn_anchor`: 40 HP, knockback resistant, floats in water, pushable by pistons.
- Lava bonus: when a player standing in lava hits the anchor entity, the dealt damage is applied a second time (2x total), with a lava particle burst and a chat message.
- Throwable item `endersteel:green_steel_respawn_anchor`: stackable up to 16, launches as a projectile, deals 1.5 hearts (3 points) of damage on entity impact, and shows explosion particles on block impact.
- Works with vanilla commands: give the item or summon the anchor entity.

## Manual textures (required)

PNG textures cannot be provided as text files. Add this file by hand to the resource pack:

- `GreenSteelRespawnAnchor_RP/textures/items/green_steel_respawn_anchor.png` — a green steel anchor with glowing golden details (16x16 or higher).

## Install

1. Let the platform package the project into a `.mcaddon` file.
2. Open the `.mcaddon` on a device with Minecraft Bedrock Edition; it imports both the behavior pack and the resource pack.
3. Create or edit a world and activate both packs.
4. Enable the "Beta APIs" experiment if prompted, since the behavior pack uses script APIs.

## Use

1. Enter the world with both packs active.
2. Give yourself the throwable anchor: run `/give @s endersteel:green_steel_respawn_anchor`.
3. Hold and use the item to throw it; a direct hit on an entity deals 1.5 hearts (3 damage points), and hitting a block spawns explosion particles.
4. Summon the anchor entity with `/summon endersteel:green_steel_respawn_anchor`.
5. Attack the anchor entity while standing in lava to trigger the double-damage bonus, particle effect, and feedback message.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/fba1cf80-bff9-48f8-90cf-34b1596d3418?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=fba1cf80-bff9-48f8-90cf-34b1596d3418
