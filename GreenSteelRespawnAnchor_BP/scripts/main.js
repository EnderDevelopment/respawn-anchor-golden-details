import { world, system } from "@minecraft/server";

// Green Steel Respawn Anchor: takes 2x damage when hit by a player who is in lava.
const ANCHOR_FAMILY = "green_steel";

function isInLava(entity) {
    try {
        return entity.isInLava === true;
    } catch {
        return false;
    }
}

// Damage feedback when the anchor (entity form) is hit while the attacker stands in lava.
world.afterEvents.entityHurt.subscribe((event) => {
    const hurtEntity = event.hurtEntity;
    if (!hurtEntity || !hurtEntity.isValid) return;

    let families = [];
    try {
        families = hurtEntity.typeFamily ? hurtEntity.typeFamily : [];
    } catch {
        families = [];
    }
    if (!families.includes(ANCHOR_FAMILY)) return;

    const damageSource = event.damageSource;
    if (!damageSource || !damageSource.damagingEntity) return;

    let attacker;
    try {
        attacker = damageSource.damagingEntity;
    } catch {
        return;
    }
    if (!attacker || !attacker.isValid || !isInLava(attacker)) return;

    // Lava bonus: double the damage that was dealt.
    const dealt = event.damage ?? 0;
    system.run(() => {
        try {
            const health = hurtEntity.getComponent("minecraft:health");
            if (!health) return;
            health.applyDamage(dealt);
            hurtEntity.dimension.spawnParticle("minecraft:lava_particle",
                { x: hurtEntity.location.x, y: hurtEntity.location.y + 0.5, z: hurtEntity.location.z });
            if (attacker.typeId === "minecraft:player") {
                attacker.sendMessage("§aThe Green Steel Respawn Anchor glows hot: double damage from lava!");
            }
        } catch {
            // entity may have died from the hit already
        }
    });
});

// Damage feedback when a thrown Green Steel Respawn Anchor projectile hits something.
world.afterEvents.projectileHitEntity.subscribe((event) => {
    const projectile = event.projectile;
    if (!projectile || projectile.typeId !== "endersteel:thrown_green_steel_anchor") return;

    const hitEntity = event.getEntityHit()?.entity;
    if (!hitEntity) return;

    system.run(() => {
        try {
            // Thrown impact: 1.5 hearts (3 points) of damage.
            const health = hitEntity.getComponent("minecraft:health");
            if (health) health.applyDamage(3);
            hitEntity.dimension.spawnParticle("minecraft:critical_hit_emitter",
                { x: hitEntity.location.x, y: hitEntity.location.y + 1, z: hitEntity.location.z });
        } catch {
            // target may be invulnerable
        }
    });
});

world.afterEvents.projectileHitBlock.subscribe((event) => {
    if (event.projectile?.typeId !== "endersteel:thrown_green_steel_anchor") return;
    system.run(() => {
        try {
            event.dimension.spawnParticle("minecraft:large_explosion",
                event.location);
        } catch {
            // ignore
        }
    });
});
